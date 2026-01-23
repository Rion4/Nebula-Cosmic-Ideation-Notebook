import { NextResponse } from 'next/server';
import clientPromise from '@/lib/mongodb';
import { ObjectId } from 'mongodb';

export async function GET() {
    try {
        const client = await clientPromise;
        const db = client.db("nebula");
        const ideas = await db.collection("ideas").find({}).sort({ created_at: -1 }).toArray();

        return NextResponse.json(ideas.map(idea => ({
            ...idea,
            id: idea._id.toString(),
            _id: undefined
        })));
    } catch (e) {
        console.error(e);
        return NextResponse.json({ error: 'Failed to fetch ideas' }, { status: 500 });
    }
}

export async function POST(request: Request) {
    try {
        const body = await request.json();
        const client = await clientPromise;
        const db = client.db("nebula");

        const newIdea = {
            title: body.title,
            description: body.description || null,
            status: body.status || "ideation",
            created_at: new Date().toISOString(),
            user_id: "00000000-0000-0000-0000-000000000000" // Mock user ID
        };

        const result = await db.collection("ideas").insertOne(newIdea);

        return NextResponse.json({
            ...newIdea,
            id: result.insertedId.toString()
        });
    } catch (e) {
        console.error(e);
        return NextResponse.json({ error: 'Failed to create idea' }, { status: 500 });
    }
}

export async function PATCH(request: Request) {
    try {
        const body = await request.json();
        const { id, ...updates } = body;

        const client = await clientPromise;
        const db = client.db("nebula");

        await db.collection("ideas").updateOne(
            { _id: new ObjectId(id) },
            { $set: updates }
        );

        return NextResponse.json({ success: true });
    } catch (e) {
        console.error(e);
        return NextResponse.json({ error: 'Failed to update idea' }, { status: 500 });
    }
}

export async function DELETE(request: Request) {
    try {
        const { searchParams } = new URL(request.url);
        const id = searchParams.get('id');

        if (!id) return NextResponse.json({ error: 'ID is required' }, { status: 400 });

        const client = await clientPromise;
        const db = client.db("nebula");

        await db.collection("ideas").deleteOne({ _id: new ObjectId(id) });

        return NextResponse.json({ success: true });
    } catch (e) {
        console.error(e);
        return NextResponse.json({ error: 'Failed to delete idea' }, { status: 500 });
    }
}
