
<?php

header("Content-Type: application/json");
$difficulty = $_GET['difficulty'] ?? "medium";
$topic = $_GET['topic'] ?? "General Knowledge";
$wikiContext = getWikiSummary($topic);

$apiKey = "AIzaSyCnJsO3YMzC1u7JdNxyl4lsw7Sw7dYH3JE";

// $url = "https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=".$apiKey;
// $url = "https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash-latest:generateContent?key=".$apiKey;
$url = "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=".$apiKey;

// $prompt = "Generate 5 multiple choice questions about $topic.
$prompt = "Use the following factual context to generate quiz questions.

Context:
$wikiContext

Generate 5 $difficulty difficulty multiple choice questions about $topic.

Return ONLY valid JSON like:

[
{
\"question\":\"...\",
\"options\":[\"A\",\"B\",\"C\",\"D\"],
\"correct\":\"...\",
\"explanation\":\"Short explanation why answer is correct\"
}
]

Do not add markdown.";

$data = [
    "contents" => [
        [
            "parts" => [
                ["text" => $prompt]
            ]
        ]
    ]
];

$ch = curl_init();

curl_setopt($ch, CURLOPT_URL, $url);
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_POST, true);

curl_setopt($ch, CURLOPT_HTTPHEADER, [
    "Content-Type: application/json"
]);

curl_setopt($ch, CURLOPT_POSTFIELDS, json_encode($data));

$response = curl_exec($ch);

curl_close($ch);
// echo $response;
// exit;

$result = json_decode($response, true);

$text = $result['candidates'][0]['content']['parts'][0]['text'] ?? '';


$text = str_replace(["```json", "```"], "", $text);
$text = trim($text);

$quiz = json_decode($text, true);

if(!$quiz){
    echo json_encode([
        "error"=>"AI returned invalid JSON",
        "raw"=>$text
    ]);
    exit;
}

echo json_encode($quiz);

function getWikiSummary($topic){

$url = "https://en.wikipedia.org/api/rest_v1/page/summary/" . urlencode($topic);

$response = @file_get_contents($url);

if(!$response) return "";

$data = json_decode($response,true);

return $data['extract'] ?? "";

}

?>