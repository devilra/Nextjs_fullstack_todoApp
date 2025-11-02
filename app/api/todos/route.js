import connectToMongo from "@/lib/mongodb";
import Todo from "@/models/Todo";
import { revalidatePath } from "next/cache";
import { NextResponse } from "next/server";

export async function GET(request) {
  try {
    await connectToMongo();
    const todos = await Todo.find().sort({ createdAt: -1 });
    return NextResponse.json({
      success: true,
      todos,
    });
  } catch (error) {
    return NextResponse.json(
      {
        success: false,
        error: error.message,
      },
      {
        status: 500,
      }
    );
  }
}

export async function POST(request) {
  try {
    const body = await request.json();
    if (!body.text || !body.text.trim()) {
      return NextResponse.json(
        {
          success: false,
          error: "Text required",
        },
        {
          status: 400,
        }
      );
    }

    await connectToMongo();

    const todo = await Todo.create({
      text: body.text.trim(),
    });

    revalidatePath("/");

    return NextResponse.json({ success: true, todo }, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      {
        success: false,
        message: error.message,
      },
      {
        status: 500,
      }
    );
  }
}

export async function PATCH(request) {
  try {
    const body = await request.json();
    const { id, text, completed } = body;
    if (!id)
      return NextResponse.json(
        { success: false, error: "id required" },
        { status: 400 }
      );
    await connectToMongo();

    const todo = await Todo.findById(id);

    if (!todo)
      return NextResponse.json(
        { success: false, error: "Not found" },
        { status: 404 }
      );

    if (typeof text !== "undefined") todo.text = text;
    if (typeof completed !== "undefined") todo.completed = completed;

    await todo.save();

    revalidatePath("/");

    return NextResponse.json({
      success: true,
      todo,
    });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: err.message },
      { status: 500 }
    );
  }
}

export async function DELETE(request) {
  try {
    const body = await request.json();
    const { id } = body;

    if (!id)
      return NextResponse.json(
        { success: false, error: "id required" },
        { status: 400 }
      );

    await connectToMongo();
    await Todo.findByIdAndDelete(id);
    revalidatePath("/");

    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: err.message },
      { status: 500 }
    );
  }
}
