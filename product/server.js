const grpc = require("@grpc/grpc-js");
const protoLoader = require("@grpc/proto-loader");
const path = require("path");

const packageDefinition = protoLoader.loadSync(
  path.join(__dirname, "product.proto"),
  {
    keepCase: true,
    longs: String,
    enums: String,
    defaults: true,
    oneofs: true,
  }
);

const productProto = grpc.loadPackageDefinition(packageDefinition).product;

function GetProduct(call, callback) {
  const { id } = call.request;

  callback(null, {
    id,
    name: "Notebook Dell",
    price: 4500.99,
  });
}

const server = new grpc.Server();

server.addService(productProto.ProductService.service, {
  GetProduct,
});

server.bindAsync(
  "0.0.0.0:50052",
  grpc.ServerCredentials.createInsecure(),
  (err, port) => {
    if (err) {
      console.error(err);
      return;
    }

    console.log(`Product API rodando na porta ${port}`);
    server.start();
  }
);