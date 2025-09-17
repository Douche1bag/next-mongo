import Product from "@/models/Product";

export async function GET(request, { params }) {
  console.debug(params)
  const id = params.id;
  const product = await Product.findById(id).populate("category");
  console.debug({ product });
  return Response.json(product);
}

export async function DELETE(request, { params }) {
  const id = params.id;
  return Response.json(await Product.findByIdAndDelete(id));
}
