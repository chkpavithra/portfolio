<?php
// Read-only MCP server (Streamable HTTP) for this site, served at /mcp.
// Speaks the stateless 2026-07-28 protocol and the older versions that start with `initialize`.
// It only reads the public Markdown files in md/. It stores nothing and needs no sign-in.

declare(strict_types=1);

const MODERN = '2026-07-28';
const META = 'io.modelcontextprotocol/';

$card = json_decode((string) file_get_contents(__DIR__ . '/.well-known/mcp/server-card.json'), true);
$versions = $card['remotes'][0]['supportedProtocolVersions'];
$site = rtrim($card['websiteUrl'], '/');

header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type, Accept, MCP-Protocol-Version, Mcp-Method, Mcp-Name, Mcp-Session-Id');
header('Cache-Control: no-store');
header('X-Content-Type-Options: nosniff');

function send(int $status, ?array $body = null): never
{
    http_response_code($status);
    if ($body !== null) {
        header('Content-Type: application/json');
        echo json_encode($body, JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE | JSON_INVALID_UTF8_SUBSTITUTE);
    }
    exit;
}

function fail(int $status, mixed $id, int $code, string $message, ?array $data = null): never
{
    $error = ['code' => $code, 'message' => $message];
    if ($data !== null) {
        $error['data'] = $data;
    }
    send($status, ['jsonrpc' => '2.0', 'id' => $id, 'error' => $error]);
}

// Everything here is public, so any web page may ask. Malformed and opaque origins are refused.
$origin = $_SERVER['HTTP_ORIGIN'] ?? null;
if ($origin !== null && !preg_match('~^https?://[a-z0-9.-]+(:\d+)?$~i', $origin)) {
    fail(403, null, -32600, 'Origin not allowed');
}

$verb = $_SERVER['REQUEST_METHOD'];
if ($verb === 'OPTIONS') {
    send(204);
}
if ($verb !== 'POST') {
    header('Allow: POST, OPTIONS');
    fail(405, null, -32600, 'Send MCP requests with POST');
}

$raw = (string) file_get_contents('php://input', false, null, 0, 65537);
if (strlen($raw) > 65536) {
    fail(413, null, -32600, 'Request is too large');
}
$request = json_decode($raw);
if ($request === null && json_last_error() !== JSON_ERROR_NONE) {
    fail(400, null, -32700, 'Parse error');
}
if (!$request instanceof stdClass || ($request->jsonrpc ?? null) !== '2.0' || !is_string($request->method ?? null)) {
    fail(400, null, -32600, 'Invalid request');
}
if (!property_exists($request, 'id')) {
    send(202);
}
$id = $request->id;
if (!is_string($id) && !is_int($id)) {
    fail(400, null, -32600, 'Invalid request');
}
$method = $request->method;
$params = json_decode((string) json_encode($request->params ?? null), true) ?? [];
if (!is_array($params)) {
    fail(400, $id, -32602, 'params must be an object');
}

// ── Protocol version ────────────────────────────────────────────────────────

$header = $_SERVER['HTTP_MCP_PROTOCOL_VERSION'] ?? null;
$asked = $params['_meta'][META . 'protocolVersion'] ?? null;
$modern = $asked !== null || $header === MODERN || $method === 'server/discover';

if ($modern) {
    $name = $_SERVER['HTTP_MCP_NAME'] ?? null;
    if ($name !== null && preg_match('/^=\?base64\?(.*)\?=$/', $name, $m)) {
        $name = base64_decode($m[1], true);
    }
    if ($header === null || $header !== $asked) {
        fail(400, $id, -32020, 'Header mismatch: MCP-Protocol-Version must match _meta');
    }
    if ($asked !== MODERN) {
        fail(400, $id, -32022, 'Unsupported protocol version', ['supported' => $versions, 'requested' => $asked]);
    }
    if (($_SERVER['HTTP_MCP_METHOD'] ?? null) !== $method) {
        fail(400, $id, -32020, 'Header mismatch: Mcp-Method must match the method');
    }
    if ($method === 'tools/call' && $name !== ($params['name'] ?? null)) {
        fail(400, $id, -32020, 'Header mismatch: Mcp-Name must match the tool name');
    }
} elseif ($header !== null && !in_array($header, $versions, true)) {
    fail(400, $id, -32022, 'Unsupported protocol version', ['supported' => $versions, 'requested' => $header]);
}

function reply(array $result, bool $cacheable = false): never
{
    global $id, $modern, $card;
    if ($modern) {
        $result = ['resultType' => 'complete'] + $result;
        $result['_meta'] = [META . 'serverInfo' => $card['serverInfo']];
        if ($cacheable) {
            $result += ['ttlMs' => 3600000, 'cacheScope' => 'public'];
        }
    }
    send(200, ['jsonrpc' => '2.0', 'id' => $id, 'result' => $result]);
}

// ── Tools ───────────────────────────────────────────────────────────────────

/** Page name => Markdown. */
function pages(): array
{
    $pages = [];
    foreach (glob(__DIR__ . '/md/*.md') ?: [] as $file) {
        $pages[basename($file, '.md')] = (string) file_get_contents($file);
    }
    return $pages;
}

function pageUrl(string $page): string
{
    global $site;
    return $page === 'index' ? "$site/" : "$site/$page/";
}

function tools(): array
{
    $readOnly = ['readOnlyHint' => true, 'destructiveHint' => false, 'idempotentHint' => true, 'openWorldHint' => false];
    return [
        [
            'name' => 'get_profile',
            'title' => 'Get the full profile',
            'description' => "Pavithra Chandrasekhar's full profile in Markdown: roles, contact details, work history, certifications, skills and education.",
            'inputSchema' => ['type' => 'object', 'properties' => new stdClass(), 'additionalProperties' => false],
            'annotations' => $readOnly,
        ],
        [
            'name' => 'read_page',
            'title' => 'Read one page',
            'description' => 'One page of the portfolio in Markdown. The pages ending in -developer cover one role each.',
            'inputSchema' => [
                'type' => 'object',
                'properties' => ['page' => ['type' => 'string', 'enum' => array_keys(pages()), 'description' => 'Page to read. "index" is the home page.']],
                'required' => ['page'],
                'additionalProperties' => false,
            ],
            'annotations' => $readOnly,
        ],
        [
            'name' => 'search_portfolio',
            'title' => 'Search the portfolio',
            'description' => 'Finds the sections that mention your words, such as a skill, employer or certification.',
            'inputSchema' => [
                'type' => 'object',
                'properties' => ['query' => ['type' => 'string', 'minLength' => 2, 'maxLength' => 200, 'description' => 'Words to look for, for example "SPFx migration".']],
                'required' => ['query'],
                'additionalProperties' => false,
            ],
            'annotations' => $readOnly,
        ],
    ];
}

function text(string $text, bool $isError = false): never
{
    reply(['content' => [['type' => 'text', 'text' => $text]], 'isError' => $isError]);
}

function search(string $query): string
{
    $words = array_unique(preg_split('/[^\p{L}\p{N}+#-]+/u', mb_strtolower($query), -1, PREG_SPLIT_NO_EMPTY) ?: []);
    $hits = [];
    foreach (pages() as $page => $markdown) {
        foreach (preg_split('/^(?=#{1,3} )/m', $markdown, -1, PREG_SPLIT_NO_EMPTY) as $section) {
            $haystack = mb_strtolower($section);
            $found = count(array_filter($words, fn ($word) => str_contains($haystack, $word)));
            if ($found > 0) {
                $times = array_sum(array_map(fn ($word) => substr_count($haystack, $word), $words));
                $hits[] = ['rank' => [$found, $times], 'text' => trim($section) . "\n\nSource: " . pageUrl($page)];
            }
        }
    }
    usort($hits, fn ($a, $b) => $b['rank'] <=> $a['rank']);
    return implode("\n\n---\n\n", array_column(array_slice($hits, 0, 5), 'text'));
}

function call(string $tool, array $args): never
{
    switch ($tool) {
        case 'get_profile':
            text(pages()['index']);
        case 'read_page':
            $page = $args['page'] ?? null;
            $pages = pages();
            if (!is_string($page) || !isset($pages[$page])) {
                text('Unknown page. Use one of: ' . implode(', ', array_keys($pages)), true);
            }
            text($pages[$page] . "\nSource: " . pageUrl($page));
        case 'search_portfolio':
            $query = $args['query'] ?? null;
            if (!is_string($query) || mb_strlen(trim($query)) < 2 || mb_strlen($query) > 200) {
                text('query must be 2 to 200 characters', true);
            }
            text(search($query) ?: 'Nothing on the site mentions that.');
        default:
            global $id;
            fail(200, $id, -32602, 'Unknown tool');
    }
}

// ── Methods ─────────────────────────────────────────────────────────────────

$capabilities = ['tools' => new stdClass()];
$instructions = 'Public facts about Pavithra Chandrasekhar, a SharePoint and Power Platform developer. Sample projects on the site use made-up data and are not client work.';

if ($method === 'tools/list') {
    reply(['tools' => tools()], true);
}
if ($method === 'tools/call') {
    if (!is_string($params['name'] ?? null) || !is_array($params['arguments'] ?? [])) {
        fail(400, $id, -32602, 'name and arguments are required');
    }
    call($params['name'], $params['arguments'] ?? []);
}
if ($modern && $method === 'server/discover') {
    reply(['supportedVersions' => $versions, 'capabilities' => $capabilities, 'instructions' => $instructions], true);
}
if (!$modern && $method === 'initialize') {
    $older = array_values(array_diff($versions, [MODERN]));
    $wanted = $params['protocolVersion'] ?? null;
    reply([
        'protocolVersion' => in_array($wanted, $older, true) ? $wanted : $older[0],
        'capabilities' => $capabilities,
        'serverInfo' => $card['serverInfo'],
        'instructions' => $instructions,
    ]);
}
if (!$modern && $method === 'ping') {
    send(200, ['jsonrpc' => '2.0', 'id' => $id, 'result' => new stdClass()]);
}
fail($modern ? 404 : 200, $id, -32601, 'Method not found');
