// Simple test script to check YouTube transcript API
async function testTranscript() {
  const videoId = "dQw4w9WgXcQ" // Rick Astley - Never Gonna Give You Up (well known video with captions)

  try {
    const response = await fetch(
      `http://localhost:3000/api/transcript?url=https://www.youtube.com/watch?v=${videoId}`
    )
    const data = await response.json()

    if (response.ok) {
      console.log("SUCCESS: Transcript extracted")
      console.log("Length:", data.transcript.length)
      console.log("First 200 characters:", data.transcript.substring(0, 200))
    } else {
      console.log("ERROR:", data.error)
    }
  } catch (error) {
    console.log("NETWORK ERROR:", error.message)
  }
}

testTranscript()
