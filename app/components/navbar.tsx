import { Crown, Home, MessageSquare, Settings, Shield } from "lucide-react"
import Link from "next/link"

export default function NavBar() {
    return (
        <nav className="w-full px-6 py-4 fixed z-10">
            <div className="mx-auto flex w-full max-w-4xl items-center justify-between rounded-full border border-white/10 bg-rift-deep/90 px-4 py-3 shadow-[0_10px_40px_rgba(2,6,23,0.45)] backdrop-blur">
                <div className="flex items-center gap-3">
                    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-rift-purple to-rift-blue text-white">
                        <Shield className="h-5 w-5" />
                    </span>
                    <div className="text-lg font-semibold tracking-tight text-slate-100">
                        Rift<span className="text-rift-purple">Coach</span>
                    </div>
                </div>
                <div className=" bg-[#1B1C2D] w-0.5 h-10"/>
                <ul className="flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-2 py-1 text-sm text-slate-200">
                    <li>
                        <button className="flex items-center gap-2 rounded-full  px-4 py-2 text-slate-100 shadow-[0_0_0_1px_rgba(109,40,217,0.35)]">
                            <Home className="h-4 w-4" />
                            Home
                        </button>
                    </li>
                    <li>
                        <Link href="/chat" className="flex items-center gap-2 rounded-full px-4 py-2 text-slate-300 hover:text-slate-100">
                            <MessageSquare className="h-4 w-4" />
                            Chatbot
                        </Link>
                    </li>
                    <li>
                        <button className="flex items-center gap-2 rounded-full px-4 py-2 text-slate-300 hover:text-slate-100">
                            <Crown className="h-4 w-4" />
                            Champions
                        </button>
                    </li>
                    <li>
                        <button className="flex items-center gap-2 rounded-full px-4 py-2 text-slate-300 hover:text-slate-100">
                            <Settings className="h-4 w-4" />
                            Settings
                        </button>
                    </li>
                </ul>
            </div>
        </nav>
    )
}
