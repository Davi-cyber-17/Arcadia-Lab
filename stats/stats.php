<?php
/* Arcadia-Lab — contador global de acessos aos jogos.
   Suba a pasta "stats" para uma hospedagem com PHP (ex.: a mesma do Snake Game)
   e coloque a URL deste arquivo em window.STATS_URL no arquivo games/registry.js.
   Os números ficam em stats-data.json (criado automaticamente, sem banco de dados). */
header('Content-Type: application/json; charset=utf-8');
header('Access-Control-Allow-Origin: *');
header('Cache-Control: no-store');

$file   = __DIR__ . '/stats-data.json';
$action = $_GET['action'] ?? 'top';

$fp = fopen($file, 'c+');
if (!$fp) { http_response_code(500); echo '{"error":"storage"}'; exit; }
flock($fp, LOCK_EX);

$data   = json_decode(stream_get_contents($fp), true);
$counts = (is_array($data) && isset($data['counts'])) ? $data['counts'] : [];
$seen   = (is_array($data) && isset($data['seen']))   ? $data['seen']   : [];

if ($action === 'hit') {
  $id = $_GET['game'] ?? '';
  // id válido e limite de 100 jogos distintos (evita lixo no arquivo)
  if (preg_match('/^[a-z0-9-]{1,40}$/', $id) && (isset($counts[$id]) || count($counts) < 100)) {
    $now = time();
    foreach ($seen as $k => $t) { if ($now - $t > 600) unset($seen[$k]); }
    // no máximo 1 contagem por pessoa/jogo a cada 10 min (anti-spam; guarda só um hash, não o IP)
    $key = substr(hash('sha256', ($_SERVER['REMOTE_ADDR'] ?? '') . '|' . $id . '|arcadia'), 0, 16);
    if (!isset($seen[$key])) {
      $counts[$id] = ($counts[$id] ?? 0) + 1;
      $seen[$key] = $now;
      ftruncate($fp, 0); rewind($fp);
      fwrite($fp, json_encode(['counts' => $counts, 'seen' => $seen]));
      fflush($fp);
    }
  }
}

flock($fp, LOCK_UN);
fclose($fp);
echo json_encode(['counts' => (object)$counts]);
