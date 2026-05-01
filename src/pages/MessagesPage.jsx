import { useState } from "react";
import { Avatar, AvatarFallback } from "../components/ui/avatar";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Textarea } from "../components/ui/textarea";
import { Badge } from "../components/ui/badge";
import { Send, Search } from "lucide-react";

const faculties = [
  { id: 1, name: "Dr. Anita Sharma", subject: "Data Structures", initials: "AS", unread: 2 },
  { id: 2, name: "Prof. Rajesh Kumar", subject: "Operating Systems", initials: "RK", unread: 0 },
  { id: 3, name: "Dr. Priya Mehta", subject: "Database Management", initials: "PM", unread: 1 },
  { id: 4, name: "Prof. Suresh Nair", subject: "Computer Networks", initials: "SN", unread: 0 },
  { id: 5, name: "Dr. Kavita Joshi", subject: "Software Engineering", initials: "KJ", unread: 0 },
];

const initialConversations = {
  1: [
    { id: 1, from: "faculty", text: "Hello John, how can I help you?", time: "10:00 AM" },
    { id: 2, from: "student", text: "Ma'am, I had a doubt regarding the assignment on linked lists.", time: "10:02 AM" },
    { id: 3, from: "faculty", text: "Sure, please go ahead and describe your doubt.", time: "10:05 AM" },
    { id: 4, from: "faculty", text: "Also, please check the reference material I shared last week.", time: "10:05 AM" },
  ],
  2: [
    { id: 1, from: "faculty", text: "Hi John, your mid-term marks have been updated.", time: "Yesterday" },
  ],
  3: [
    { id: 1, from: "faculty", text: "Please submit your project proposal by Friday.", time: "Mon" },
    { id: 2, from: "student", text: "Sure ma'am, I will submit it on time.", time: "Mon" },
    { id: 3, from: "faculty", text: "Great, let me know if you need any guidance.", time: "Mon" },
  ],
  4: [],
  5: [],
};

export function MessagesPage() {
  const [selectedFaculty, setSelectedFaculty] = useState(faculties[0]);
  const [conversations, setConversations] = useState(initialConversations);
  const [newMessage, setNewMessage] = useState("");
  const [search, setSearch] = useState("");

  const filteredFaculty = faculties.filter(
    (f) =>
      f.name.toLowerCase().includes(search.toLowerCase()) ||
      f.subject.toLowerCase().includes(search.toLowerCase())
  );

  const sendMessage = () => {
    if (!newMessage.trim()) return;
    
    const msg = {
      id: Date.now(),
      from: "student",
      text: newMessage.trim(),
      time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    };

    setConversations((prev) => ({
      ...prev,
      [selectedFaculty.id]: [...(prev[selectedFaculty.id] || []), msg],
    }));
    
    setNewMessage("");
  };

  const messages = conversations[selectedFaculty.id] || [];

  return (
    <div className="flex-1 p-6">
      <div className="flex h-[calc(100vh-120px)] bg-white/80 backdrop-blur-sm rounded-2xl shadow-md overflow-hidden border border-indigo-100">
        {/* Faculty List */}
        <div className="w-72 border-r border-indigo-100 flex flex-col bg-white/40">
          <div className="p-4 border-b border-indigo-100">
            <h2 className="text-lg font-bold text-gray-800 mb-3">Messages</h2>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <Input
                placeholder="Search faculty..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="pl-9 bg-gray-50/50 border-gray-200 text-sm focus:ring-indigo-500"
              />
            </div>
          </div>
          <div className="flex-1 overflow-y-auto">
            {filteredFaculty.map((faculty) => (
              <button
                key={faculty.id}
                onClick={() => setSelectedFaculty(faculty)}
                className={`w-full flex items-center space-x-3 px-4 py-4 transition-all text-left group ${
                  selectedFaculty.id === faculty.id 
                    ? "bg-indigo-50 border-r-4 border-indigo-500" 
                    : "hover:bg-gray-50/80"
                }`}
              >
                <Avatar className="w-10 h-10 flex-shrink-0 shadow-sm">
                  <AvatarFallback className="bg-gradient-to-br from-indigo-400 to-teal-400 text-white text-xs font-bold">
                    {faculty.initials}
                  </AvatarFallback>
                </Avatar>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <span className={`text-sm font-bold truncate ${selectedFaculty.id === faculty.id ? "text-indigo-700" : "text-gray-800"}`}>
                      {faculty.name}
                    </span>
                    {faculty.unread > 0 && (
                      <Badge className="bg-indigo-500 text-white text-[10px] px-1.5 py-0 min-w-[18px] flex justify-center">
                        {faculty.unread}
                      </Badge>
                    )}
                  </div>
                  <p className="text-[11px] text-gray-500 font-medium truncate uppercase tracking-tighter">
                    {faculty.subject}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Conversation Area */}
        <div className="flex-1 flex flex-col">
          {/* Header */}
          <div className="flex items-center space-x-3 px-6 py-4 border-b border-indigo-100 bg-white/60 backdrop-blur-md">
            <Avatar className="w-10 h-10 shadow-sm">
              <AvatarFallback className="bg-gradient-to-br from-indigo-400 to-teal-400 text-white font-bold">
                {selectedFaculty.initials}
              </AvatarFallback>
            </Avatar>
            <div>
              <p className="text-gray-800 font-bold">{selectedFaculty.name}</p>
              <p className="text-xs font-semibold text-teal-600 uppercase tracking-widest">{selectedFaculty.subject}</p>
            </div>
          </div>

          {/* Messages Container */}
          <div className="flex-1 overflow-y-auto p-6 space-y-4 bg-gray-50/30">
            {messages.length === 0 && (
              <div className="flex flex-col items-center justify-center h-full text-gray-400">
                <div className="bg-gray-100 p-4 rounded-full mb-3">
                  <Send className="w-8 h-8 opacity-20" />
                </div>
                <p className="text-sm font-medium">No messages yet. Start the conversation!</p>
              </div>
            )}
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex ${msg.from === "student" ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`max-w-xs lg:max-w-md px-4 py-3 rounded-2xl text-sm shadow-sm ${
                    msg.from === "student"
                      ? "bg-gradient-to-r from-indigo-500 to-teal-500 text-white rounded-br-none"
                      : "bg-white border border-indigo-50 text-gray-800 rounded-bl-none"
                  }`}
                >
                  <p className="leading-relaxed">{msg.text}</p>
                  <p className={`text-[10px] mt-1.5 font-bold uppercase tracking-tighter ${
                    msg.from === "student" ? "text-indigo-100/80" : "text-gray-400"
                  }`}>
                    {msg.time}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Message Input Area */}
          <div className="px-6 py-5 border-t border-indigo-100 bg-white/80">
            <p className="text-[10px] font-bold text-indigo-400 uppercase tracking-widest mb-3 px-1">
              For academic purposes only
            </p>
            <div className="flex items-end space-x-3">
              <Textarea
                placeholder={`Message ${selectedFaculty.name}...`}
                value={newMessage}
                onChange={(e) => setNewMessage(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && !e.shiftKey) {
                    e.preventDefault();
                    sendMessage();
                  }
                }}
                className="flex-1 resize-none bg-gray-50/50 border-gray-200 focus:ring-indigo-500 min-h-[46px] max-h-32 rounded-xl py-3 px-4"
                rows={1}
              />
              <Button
                onClick={sendMessage}
                disabled={!newMessage.trim()}
                className="bg-gradient-to-r from-indigo-600 to-teal-600 text-white hover:from-indigo-700 hover:to-teal-700 h-[46px] w-[46px] rounded-xl shadow-lg shadow-indigo-200 transition-all active:scale-95"
              >
                <Send className="w-5 h-5" />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
