export async function POST(request) {
    try {
        const data = await request.json(); 

        console.log('Payment Callback Data:', data);

     
        return new Response(JSON.stringify({ message: 'Callback received' }), {
            status: 200,
            headers: {
                'Content-Type': 'application/json',
            },
        });
    } catch (error) {
        console.error('Error processing callback:', error);

        return new Response(JSON.stringify({ error: 'Internal Server Error' }), {
            status: 500,
            headers: {
                'Content-Type': 'application/json',
            },
        });
    }
}
