const grpc = require("@grpc/grpc-js");
const protoLoader = require("@grpc/proto-loader");
const path = require("path");

const packageDefinition = protoLoader.loadSync(
  path.join(__dirname, "user.proto"),
  {
    keepCase: true,
    longs: String,
    enums: String,
    defaults: true,
    oneofs: true,
  }
);

const userProto = grpc.loadPackageDefinition(packageDefinition).user;

function GetUser(call, callback) {
  const { id } = call.request;

  callback(null, {
    id,
    name: "Nicolas Marcari",
    email: "nicolas@email.com",
  });
}

const server = new grpc.Server();

server.addService(userProto.UserService.service, {
  GetUser,
});

server.bindAsync(
  "0.0.0.0:50051",
  grpc.ServerCredentials.createInsecure(),
  (err, port) => {
    if (err) {
      console.error(err);
      return;
    }

    console.log(`User API rodando na porta ${port}`);
    server.start();
  }
);