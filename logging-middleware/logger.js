const TOKEN = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJNYXBDbGFpbXMiOnsiYXVkIjoiaHR0cDovLzIwLjI0NC41Ni4xNDQvZXZhbHVhdGlvbi1zZXJ2aWNlIiwiZW1haWwiOiJyYXZpc2hhbmthcmdhbmVzaDIwMDRAZ21haWwuY29tIiwiZXhwIjoxNzc4OTI3MDQ3LCJpYXQiOjE3Nzg5MjYxNDcsImlzcyI6IkFmZm9yZCBNZWRpY2FsIFRlY2hub2xvZ2llcyBQcml2YXRlIExpbWl0ZWQiLCJqdGkiOiIyYTJlMTg0Yy03OTNiLTQwYmUtYmU5OC1kMTVhOWM2NGViMGQiLCJsb2NhbGUiOiJlbi1JTiIsIm5hbWUiOiJyYXZpc2hhbmthciBnIiwic3ViIjoiZTY1Nzk1YTgtNGI5YS00MmRlLWE4MWQtOTJhYjgxOGY4ODdlIn0sImVtYWlsIjoicmF2aXNoYW5rYXJnYW5lc2gyMDA0QGdtYWlsLmNvbSIsIm5hbWUiOiJyYXZpc2hhbmthciBnIiwicm9sbE5vIjoiMjJtaWMwMDM0IiwiYWNjZXNzQ29kZSI6IlNmRnVXZyIsImNsaWVudElEIjoiZTY1Nzk1YTgtNGI5YS00MmRlLWE4MWQtOTJhYjgxOGY4ODdlIiwiY2xpZW50U2VjcmV0IjoidnZLdXVyTlhDQkFjWUJwSiJ9.LgZpLq_kzwLZ6ifxk4zxBERw63VUaNaKiBUa3fQf584"
async function Log(stack, level, package_name, message) {
    try {
        const response = await fetch('http://4.224.186.213/evaluation-service/logs', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${TOKEN}`
            },
            body: JSON.stringify({
                stack: stack,
                level: level,
                package: package_name,
                message: message
            })
        })
        const data = await response.json()
        console.log('Log created:', data.logID)
        return data
    } catch (error) {
        console.error('Logging failed:', error)
    }
}
module.exports = { Log }