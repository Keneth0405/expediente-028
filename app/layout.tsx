import type {Metadata,Viewport} from 'next';
import './globals.css';
import './investigation.css';
export const metadata:Metadata={title:'EXPEDIENTE 028 | Una investigación privada',description:'Una historia de amor, mentiras y secretos.',manifest:'/manifest.webmanifest',robots:{index:false,follow:false},icons:{icon:'/icon.svg'}};
export const viewport:Viewport={themeColor:'#111013',width:'device-width',initialScale:1};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="es"><body>{children}</body></html>;}
