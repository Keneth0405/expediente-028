export interface QueryResult { meta:{changes:number} }
export interface BoundQuery {
 first<T=Record<string,unknown>>():Promise<T|null>;
 all<T=Record<string,unknown>>():Promise<{results:T[]}>;
 run():Promise<QueryResult>;
}
export interface GameDatabase {prepare(query:string):{bind(...args:unknown[]):BoundQuery}&BoundQuery}
export interface GameBucket {
 put(key:string,body:ReadableStream<Uint8Array>,options:{httpMetadata:{contentType:string}}):Promise<unknown>;
 get(key:string):Promise<{body:BodyInit|null;httpMetadata?:{contentType?:string}}|null>;
}
export type Runtime={DB?:GameDatabase;BUCKET?:GameBucket;ADMIN_PASSWORD?:string;SESSION_SECRET?:string;ALBUM_MEDIA_KEY?:string;PLAYER_PASSWORD?:string};
