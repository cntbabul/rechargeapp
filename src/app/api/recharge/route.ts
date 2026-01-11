import { NextResponse } from 'next/server';

export async function POST(request: Request) {
    try {
        const body = await request.json();
        const { mobile, operator, planId, amount } = body;

        // Simulate API Key Check
        const apiKey = process.env.RECHARGE_API_KEY;
        if (!apiKey) {
            console.warn("API Key missing, using mock mode");
            // In a real app, you might return 500 or just mock it as requested by user context "I will add api key later"
        }

        // Mock processing logic
        console.log(`Processing recharge for ${mobile} on ${operator} with plan ${planId}`);

        // Simulate network delay
        await new Promise(resolve => setTimeout(resolve, 1500));

        // Return success
        return NextResponse.json({
            success: true,
            message: 'Recharge Request Accepted',
            transactionId: `TXN_${Date.now()}`
        });

    } catch (error) {
        return NextResponse.json(
            { success: false, message: 'Internal Server Error' },
            { status: 500 }
        );
    }
}
