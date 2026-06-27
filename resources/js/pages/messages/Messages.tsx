import { useState, useEffect, useRef } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import api from '@/services/api';
import { Send, MessageCircle, User, ChevronRight } from 'lucide-react';

export default function Messages() {
    const { user } = useAuth();
    const [searchParams] = useSearchParams();
    const [conversations, setConversations] = useState([]);
    const [activeConv, setActiveConv] = useState(null);
    const [messages, setMessages] = useState([]);
    const [newMessage, setNewMessage] = useState('');
    const [loading, setLoading] = useState(true);
    const [sending, setSending] = useState(false);
    const messagesEndRef = useRef(null);

    const eventId = searchParams.get('eventId');
    const organizerId = searchParams.get('organizerId');

    useEffect(() => {
        api.get('/conversations').then((res) => {
            setConversations(res.data.data || []);
            if (res.data.data?.length > 0 && !activeConv) {
                handleSelectConversation(res.data.data[0]);
            }
        }).catch(() => {}).finally(() => setLoading(false));
    }, []);

    useEffect(() => {
        if (activeConv) {
            api.get(`/messages?conversation_id=${activeConv.id}`).then((res) => {
                setMessages(res.data.data || []);
            }).catch(() => {});
        }
    }, [activeConv]);

    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages]);

    const getUnreadCount = (conv) => {
        if (!conv.lastMessage || !user) return 0;
        // Count messages from the other user that are unread (no read_at)
        return conv.lastMessage.sender_id !== user.id && !conv.lastMessage.read_at ? 1 : 0;
    };

    const handleSelectConversation = (conv) => {
        setActiveConv(conv);
        // Mark messages as read visually
        if (conv.lastMessage?.sender_id !== user?.id && !conv.lastMessage?.read_at) {
            api.post('/messages/read', { conversation_id: conv.id }).catch(() => {});
        }
    };

    const handleStartConversation = async () => {
        if (!organizerId) return;
        try {
            const res = await api.post('/conversations', {
                recipient_id: parseInt(organizerId),
                subject: `About Event #${eventId}`,
                message: 'Hello, I have a question about this event.',
            });
            const newConv = res.data.data;
            setConversations([newConv, ...conversations]);
            setActiveConv(newConv);
            setMessages(newConv.messages || []);
        } catch (err) {
            alert('Failed to start conversation.');
        }
    };

    const handleSend = async (e) => {
        e.preventDefault();
        if (!newMessage.trim() || !activeConv) return;
        setSending(true);
        try {
            const res = await api.post('/messages', {
                conversation_id: activeConv.id,
                content: newMessage,
            });
            setMessages([...messages, res.data.data]);
            setNewMessage('');
        } catch (err) {
            alert('Failed to send message.');
        } finally {
            setSending(false);
        }
    };

    const otherParticipant = (conv) => {
        return conv.users?.find((u) => u.id !== user?.id);
    };

    if (loading) return <div className="flex justify-center py-12"><div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div></div>;

    return (
        <div>
            <h1 className="page-title mb-6">Messages</h1>

            {organizerId && conversations.length === 0 && (
                <div className="mb-4 p-4 bg-blue-50 dark:bg-blue-950/30 rounded-xl border border-blue-100 dark:border-blue-900/50">
                    <p className="text-sm text-blue-700 dark:text-blue-400 mb-2">Start a conversation with the event organizer?</p>
                    <button onClick={handleStartConversation}
                        className="btn-primary">
                        <MessageCircle className="h-4 w-4" /> Start Conversation
                    </button>
                </div>
            )}

            <div className="card-table flex h-[600px]">
                <div className="w-80 border-r overflow-y-auto flex-shrink-0">
                    <div className="p-3 border-b bg-muted/30">
                        <h3 className="text-sm font-semibold">Conversations</h3>
                    </div>
                    {conversations.length === 0 ? (
                        <div className="p-6 text-center text-sm text-muted-foreground">
                            <MessageCircle className="h-8 w-8 mx-auto mb-2 text-muted-foreground" />
                            <p>No conversations yet</p>
                        </div>
                    ) : (
                        conversations.map((conv) => {
                            const other = otherParticipant(conv);
                            return (
                                <button key={conv.id} onClick={() => handleSelectConversation(conv)}
                                    className={`w-full text-left p-3 border-b hover:bg-muted/30 transition-colors flex items-center gap-3 ${activeConv?.id === conv.id ? 'bg-muted/50' : ''}`}>
                                    <div className="w-8 h-8 rounded-full bg-muted flex items-center justify-center flex-shrink-0">
                                        <User className="h-4 w-4 text-muted-foreground" />
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <div className="flex items-center gap-2">
                                            <p className={`text-sm truncate ${getUnreadCount(conv) > 0 ? 'font-bold' : 'font-medium'}`}>
                                                {other?.name || conv.subject || 'Conversation'}
                                            </p>
                                            {getUnreadCount(conv) > 0 && (
                                                <span className="w-2 h-2 rounded-full bg-primary flex-shrink-0" />
                                            )}
                                        </div>
                                        <p className="text-xs text-muted-foreground truncate">{conv.subject || 'No subject'}</p>
                                    </div>
                                    <ChevronRight className="h-4 w-4 text-muted-foreground flex-shrink-0" />
                                </button>
                            );
                        })
                    )}
                </div>

                <div className="flex-1 flex flex-col">
                    {activeConv ? (
                        <>
                            <div className="p-3 border-b bg-muted/30">
                                <h3 className="text-sm font-semibold">{otherParticipant(activeConv)?.name || 'Conversation'}</h3>
                            </div>
                            <div className="flex-1 overflow-y-auto p-4 space-y-4">
                                {messages.length === 0 ? (
                                    <div className="text-center py-12 text-sm text-muted-foreground">
                                        <p>No messages yet. Start the conversation!</p>
                                    </div>
                                ) : (
                                    messages.map((msg) => (
                                        <div key={msg.id} className={`flex ${msg.sender_id === user?.id ? 'justify-end' : 'justify-start'}`}>
                                            <div className={`max-w-[70%] rounded-lg px-4 py-2 ${
                                                msg.sender_id === user?.id
                                                    ? 'bg-primary text-primary-foreground'
                                                    : 'bg-muted'
                                            }`}>
                                                <p className="text-sm">{msg.content}</p>
                                                <p className="text-xs opacity-70 mt-1">{new Date(msg.created_at).toLocaleTimeString()}</p>
                                            </div>
                                        </div>
                                    ))
                                )}
                                <div ref={messagesEndRef} />
                            </div>
                            <form onSubmit={handleSend} className="border-t p-3 flex gap-2">
                                <input type="text" value={newMessage} onChange={(e) => setNewMessage(e.target.value)}
                                    placeholder="Type a message..." className="flex-1 px-3 py-2 border rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary" />
                                <button type="submit" disabled={sending || !newMessage.trim()}
                                    className="bg-primary text-primary-foreground p-2 rounded-md hover:bg-primary/90 transition-colors disabled:opacity-50">
                                    <Send className="h-4 w-4" />
                                </button>
                            </form>
                        </>
                    ) : (
                        <div className="flex-1 flex items-center justify-center text-center p-6">
                            <div>
                                <MessageCircle className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
                                <h3 className="font-semibold mb-2">Select a conversation</h3>
                                <p className="text-sm text-muted-foreground">Choose a conversation from the left or start a new one.</p>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
