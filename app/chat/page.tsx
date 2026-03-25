import { Shield, X } from "lucide-react";
import NavBar from "../components/navbar";

export default function ChatBot() {
    return (
        <>
            <main>
                <NavBar />
                <section className="flex mt-30 max-w-7xl m-auto">
                    <div>
                        <h2>Histórico</h2>
                        <X />
                        <div className="h-0.5 w-36 bg-amber-200" />
                        <button>+ Novo Chat</button>

                    </div>

                    <header className="flex justify-between border w-full">
                        <div className="flex gap-5 items-center">
                            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-rift-purple to-rift-blue text-white">
                                <Shield className="h-5 w-5" />
                            </span>
                            <span>
                                <h2>RiftCoach Assistent</h2>
                                <p>Online</p>
                            </span>

                        </div>
                        <div>
                            <p>PATCH 14.5</p>
                        </div>
                    </header>

                </section>
            </main>
        </>
    )
}