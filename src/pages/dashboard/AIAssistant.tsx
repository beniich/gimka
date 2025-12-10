import { useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
    Send,
    Bot,
    User,
    Sparkles,
    Image as ImageIcon,
    FileText,
    Dumbbell,
    Utensils,
    Loader2,
    Zap
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface Message {
    id: string;
    role: "user" | "assistant";
    content: string;
    type: "text" | "image";
    timestamp: Date;
}

const suggestions = [
    { icon: Dumbbell, label: "Programme Musculation", prompt: "Crée un programme de musculation sur 4 jours pour la prise de masse." },
    { icon: Utensils, label: "Plan Nutrition", prompt: "Génère un plan nutritionnel riche en protéines pour une femme de 60kg." },
    { icon: FileText, label: "Analyse Performance", prompt: "Analyse mes performances : j'ai augmenté mon max au squat de 10kg en 2 mois." },
    { icon: ImageIcon, label: "Générer Exercice", prompt: "Génère une image illustrative d'un squat parfait." },
];

export default function AIAssistant() {
    const [messages, setMessages] = useState<Message[]>([
        {
            id: "1",
            role: "assistant",
            content: "Bonjour ! Je suis votre coach IA GymFlow Pro. Je peux créer des programmes, analyser vos performances ou générer des visuels d'exercices. Comment puis-je vous aider aujourd'hui ?",
            type: "text",
            timestamp: new Date()
        }
    ]);
    const [inputValue, setInputValue] = useState("");
    const [isLoading, setIsLoading] = useState(false);
    const scrollAreaRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (scrollAreaRef.current) {
            scrollAreaRef.current.scrollTop = scrollAreaRef.current.scrollHeight;
        }
    }, [messages]);

    const handleSendMessage = async (content: string) => {
        if (!content.trim()) return;

        const newMessage: Message = {
            id: Date.now().toString(),
            role: "user",
            content: content,
            type: "text",
            timestamp: new Date()
        };

        setMessages(prev => [...prev, newMessage]);
        setInputValue("");
        setIsLoading(true);

        // Simulation de réponse IA (À remplacer par un appel API réel OpenAI/Anthropic)
        setTimeout(() => {
            let aiResponseContent = "";
            let aiResponseType: "text" | "image" = "text";

            if (content.toLowerCase().includes("image") || content.toLowerCase().includes("visuel")) {
                aiResponseContent = "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=800&auto=format&fit=crop&q=60"; // Placeholder image de sport
                aiResponseType = "image";
            } else if (content.toLowerCase().includes("programme")) {
                aiResponseContent = `Voici un programme suggéré basé sur votre demande :
        
**Jour 1 : Pectoraux / Triceps**
- Développé couché : 4x8-10
- Écartés inclinés : 3x12
- Dips : 3xMax
- Extension triceps : 3x15

**Jour 2 : Dos / Biceps**
- Tractions : 4xMax
- Rowing barre : 4x10
- Curl barre : 3x12
- Curl marteau : 3x12

N'oubliez pas de bien vous échauffer ! Voulez-vous des détails sur l'alimentation ?`;
            } else {
                aiResponseContent = "C'est noté ! Je peux vous aider à optimiser cela. Avez-vous besoin d'autres conseils spécifiques sur l'exécution ou la fréquence ?";
            }

            const aiResponse: Message = {
                id: (Date.now() + 1).toString(),
                role: "assistant",
                content: aiResponseContent,
                type: aiResponseType,
                timestamp: new Date()
            };

            setMessages(prev => [...prev, aiResponse]);
            setIsLoading(false);
        }, 1500);
    };

    return (
        <div className="flex h-[calc(100vh-2rem)] flex-col gap-4 p-4 md:p-8 pt-6">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight flex items-center gap-2">
                        <Sparkles className="h-8 w-8 text-primary" />
                        GymFlow AI Pro
                    </h1>
                    <p className="text-muted-foreground mt-1">
                        Votre assistant intelligent pour le coaching, la nutrition et l'analyse.
                    </p>
                </div>
                <Badge variant="outline" className="hidden md:flex gap-1 border-primary/20 bg-primary/5 text-primary">
                    <Zap className="h-3 w-3" /> Powered by LLM-4
                </Badge>
            </div>

            <div className="flex-1 grid grid-cols-1 lg:grid-cols-4 gap-6 min-h-0">
                {/* Main Chat Area */}
                <Card className="lg:col-span-3 flex flex-col h-full border-primary/10 shadow-lg">
                    <CardHeader className="border-b px-6 py-4 bg-muted/30">
                        <CardTitle className="text-base font-medium flex items-center gap-2">
                            <Bot className="h-4 w-4 text-primary" />
                            Chat sécurisé
                        </CardTitle>
                    </CardHeader>

                    <CardContent className="flex-1 p-0 flex flex-col min-h-0">
                        <ScrollArea className="flex-1 p-6" ref={scrollAreaRef}>
                            <div className="space-y-6">
                                {messages.map((m) => (
                                    <motion.div
                                        key={m.id}
                                        initial={{ opacity: 0, y: 10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        className={`flex gap-4 ${m.role === "user" ? "flex-row-reverse" : ""}`}
                                    >
                                        <Avatar className={`h-8 w-8 border ${m.role === "assistant" ? "bg-primary/10 border-primary/20" : "bg-muted border-border"}`}>
                                            {m.role === "assistant" ? (
                                                <AvatarImage src="/bot-avatar.png" />
                                            ) : (
                                                <AvatarImage src="/user-avatar.png" />
                                            )}
                                            <AvatarFallback>
                                                {m.role === "assistant" ? <Bot className="h-4 w-4 text-primary" /> : <User className="h-4 w-4" />}
                                            </AvatarFallback>
                                        </Avatar>

                                        <div className={`flex flex-col gap-1 max-w-[80%] ${m.role === "user" ? "items-end" : "items-start"}`}>
                                            <div
                                                className={`rounded-2xl px-4 py-3 text-sm shadow-sm ${m.role === "user"
                                                        ? "bg-primary text-primary-foreground"
                                                        : "bg-muted/50 border border-border/50 text-foreground"
                                                    }`}
                                            >
                                                {m.type === "image" ? (
                                                    <div className="space-y-2">
                                                        <p>Voici l'image générée :</p>
                                                        <img src={m.content} alt="AI generated" className="rounded-lg shadow-md max-w-full h-auto border border-border/50" />
                                                    </div>
                                                ) : (
                                                    <div className="whitespace-pre-wrap leading-relaxed">{m.content}</div>
                                                )}
                                            </div>
                                            <span className="text-[10px] text-muted-foreground px-1">
                                                {m.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                            </span>
                                        </div>
                                    </motion.div>
                                ))}
                                {isLoading && (
                                    <div className="flex gap-4">
                                        <Avatar className="h-8 w-8 bg-primary/10 border-primary/20">
                                            <AvatarFallback><Bot className="h-4 w-4 text-primary" /></AvatarFallback>
                                        </Avatar>
                                        <div className="flex items-center gap-2 text-muted-foreground text-sm py-2 px-1">
                                            <Loader2 className="h-4 w-4 animate-spin" />
                                            L'IA réfléchit...
                                        </div>
                                    </div>
                                )}
                            </div>
                        </ScrollArea>

                        {/* Input Area */}
                        <div className="p-4 bg-background border-t">
                            <form
                                onSubmit={(e) => { e.preventDefault(); handleSendMessage(inputValue); }}
                                className="flex gap-3 items-center"
                            >
                                <Input
                                    value={inputValue}
                                    onChange={(e) => setInputValue(e.target.value)}
                                    placeholder="Posez une question sur le sport, la nutrition ou demandez une image..."
                                    className="flex-1 bg-muted/50 border-primary/10 focus-visible:ring-primary/20"
                                />
                                <Button type="submit" size="icon" disabled={isLoading || !inputValue.trim()} className="h-10 w-10 shrink-0 shadow-sm transition-all hover:scale-105">
                                    <Send className="h-4 w-4" />
                                </Button>
                            </form>
                        </div>
                    </CardContent>
                </Card>

                {/* Sidebar Suggestions */}
                <div className="flex flex-col gap-4">
                    <Card className="bg-primary/5 border-primary/10 shadow-sm">
                        <CardHeader className="py-4">
                            <CardTitle className="text-sm font-medium text-primary flex items-center gap-2">
                                <Sparkles className="h-4 w-4" />
                                Suggestions Rapides
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="grid gap-2">
                            {suggestions.map((s, i) => (
                                <Button
                                    key={i}
                                    variant="outline"
                                    className="w-full justify-start h-auto py-3 px-3 text-left whitespace-normal bg-background/50 hover:bg-background hover:border-primary/30 transition-all group"
                                    onClick={() => handleSendMessage(s.prompt)}
                                >
                                    <s.icon className="h-4 w-4 mr-3 text-muted-foreground group-hover:text-primary transition-colors mt-0.5 shrink-0" />
                                    <div className="flex flex-col items-start gap-0.5 overflow-hidden">
                                        <span className="font-medium text-xs text-foreground group-hover:text-primary">{s.label}</span>
                                        <span className="text-[10px] text-muted-foreground line-clamp-1 opacity-80">{s.prompt}</span>
                                    </div>
                                </Button>
                            ))}
                        </CardContent>
                    </Card>

                    <Card className="flex-1 border-dashed shadow-none bg-transparent">
                        <CardHeader className="py-4">
                            <CardTitle className="text-sm font-medium text-muted-foreground">Capacités</CardTitle>
                        </CardHeader>
                        <CardContent className="text-sm text-muted-foreground space-y-3">
                            <div className="flex items-center gap-2">
                                <div className="w-1.5 h-1.5 rounded-full bg-green-500" />
                                Génération de texte (GPT-4o)
                            </div>
                            <div className="flex items-center gap-2">
                                <div className="w-1.5 h-1.5 rounded-full bg-blue-500" />
                                Création d'images (DALL-E 3)
                            </div>
                            <div className="flex items-center gap-2">
                                <div className="w-1.5 h-1.5 rounded-full bg-purple-500" />
                                Analyse de fichiers PDF/CSV
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    );
}
