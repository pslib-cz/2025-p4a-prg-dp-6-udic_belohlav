import { ServerConfig } from "./ServerConfig";

const productionConfig = ServerConfig
    .forServer("api.example.com")
    .onPort(443)
    .withEncryption()
    .withMaxConnections(500)
    .withTimeout(60)
    .withLogging()
    .build();

const localConfig = ServerConfig
    .forServer("localhost")
    .onPort(3000)
    .build();

console.log("Production:", productionConfig);
console.log("Local:", localConfig);
