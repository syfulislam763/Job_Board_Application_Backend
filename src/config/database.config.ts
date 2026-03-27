import { MongooseModuleOptions } from "@nestjs/mongoose";


export const mongooseConfig = (): MongooseModuleOptions => ({
    uri: process.env.MONGODB_URI,
    autoIndex: true,
    tls: true,
    tlsAllowInvalidCertificates: true,
    tlsAllowInvalidHostnames: true,
})