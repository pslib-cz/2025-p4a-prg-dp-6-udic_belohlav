export class ServerConfig {
    readonly address: string;
    readonly port: number;
    readonly encryption: boolean;
    readonly maxConnections: number;
    readonly timeoutSeconds: number;
    readonly logging: boolean;

    private constructor(builder: ServerConfigBuilder) {
        this.address = builder.address;
        this.port = builder.port;
        this.encryption = builder.encryption;
        this.maxConnections = builder.maxConnections;
        this.timeoutSeconds = builder.timeoutSeconds;
        this.logging = builder.logging;
    }

    static forServer(address: string): ServerConfigBuilder {
        return new ServerConfigBuilder(address);
    }
}

class ServerConfigBuilder {
    readonly address: string;
    port!: number;
    encryption: boolean = false;
    maxConnections: number = 100;
    timeoutSeconds: number = 30;
    logging: boolean = false;

    constructor(address: string) {
        this.address = address;
    }

    onPort(port: number): this {
        this.port = port;
        return this;
    }

    withEncryption(): this {
        this.encryption = true;
        return this;
    }

    withMaxConnections(max: number): this {
        this.maxConnections = max;
        return this;
    }

    withTimeout(seconds: number): this {
        this.timeoutSeconds = seconds;
        return this;
    }

    withLogging(): this {
        this.logging = true;
        return this;
    }

    build(): ServerConfig {
        if (!this.port) {
            throw new Error("Port is required");
        }
        return new (ServerConfig as any)(this);
    }
}
