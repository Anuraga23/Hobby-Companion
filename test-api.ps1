# Test your new API key
# Replace YOUR_NEW_API_KEY with the key from Google AI Studio

$apiKey = "AIzaSyBO39ZjyTD45MUmXxdWE3PtyIDSw4mEBVs"
$url = "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash-exp:generateContent"

$body = @{
    contents = @(
        @{
            parts = @(
                @{
                    text = "Hello, are you working?"
                }
            )
        }
    )
} | ConvertTo-Json -Depth 10

$headers = @{
    "Content-Type" = "application/json"
    "x-goog-api-key" = $apiKey
}

try {
    $response = Invoke-RestMethod -Uri $url -Method Post -Headers $headers -Body $body
    Write-Host "✅ SUCCESS! API Key is working!" -ForegroundColor Green
    Write-Host "Response: $($response.candidates[0].content.parts[0].text)" -ForegroundColor Cyan
} catch {
    Write-Host "❌ ERROR: $($_.Exception.Message)" -ForegroundColor Red
    Write-Host "Try model: gemini-2.0-flash-thinking-exp-1219" -ForegroundColor Yellow
}
