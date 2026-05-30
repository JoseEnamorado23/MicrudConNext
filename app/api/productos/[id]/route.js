// app/api/productos/[id]/route.js
import { NextResponse } from 'next/server';
import { getProductoById, updateProducto, deleteProducto } from '@/lib/db';

export async function GET(request, { params }) {
  const producto = getProductoById(params.id);
  if (!producto) {
    return NextResponse.json({ error: 'No encontrado' }, { status: 404 });
  }
  return NextResponse.json(producto);
}

export async function PUT(request, { params }) {
  const body = await request.json();
  const actualizado = updateProducto(params.id, body);
  if (!actualizado) {
    return NextResponse.json({ error: 'No encontrado' }, { status: 404 });
  }
  return NextResponse.json(actualizado);
}

export async function DELETE(request, { params }) {
  const eliminado = deleteProducto(params.id);
  if (!eliminado) {
    return NextResponse.json({ error: 'No encontrado' }, { status: 404 });
  }
  return NextResponse.json({ mensaje: 'Producto eliminado correctamente' });
}