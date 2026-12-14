import dotenv from "dotenv";
import mongoose, { Mongoose } from "mongoose";

dotenv.config();

export interface IMongodbConfig {
    client: Mongoose | null;
    init: () => Promise<Mongoose | undefined>;
    close: () => Promise<void>;
}

export class MongodbConfig implements IMongodbConfig {
    static instance: MongodbConfig | null = null;
    private mongodb_url: string = "";
    public client: Mongoose | null = null;

    constructor() {
        if (MongodbConfig.instance) {
            return MongodbConfig.instance;
        }
        this.mongodb_url =
            process.env.MONGO_URI || "mongodb://127.0.0.1:27017/video-player";
        MongodbConfig.instance = this;
    }

    private async verifyConnection(): Promise<void> {
        if (!this.client) {
            throw new Error("MongoDB client is not defined");
        }
        await this.client.connection.db?.admin().ping();
        console.log("MongoDB connection successful!");
    }

    init = async (): Promise<Mongoose | undefined> => {
        try {
            if (!this.mongodb_url) {
                throw new Error("MONGO_URI is not defined");
            }
            this.client = await mongoose.connect(this.mongodb_url);
            await this.verifyConnection();
            return this.client;
        } catch (error: any) {
            console.error(`Error connecting to MongoDB: ${error.message}`);
            throw error;
        }
    };

    close = async (): Promise<void> => {
        try {
            if (this.client) {
                await this.client.disconnect();
                console.log("MongoDB connection closed.");
            }
        } catch (error: any) {
            console.error(`Error closing MongoDB connection: ${error.message}`);
        }
    };
}
