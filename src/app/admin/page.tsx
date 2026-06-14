"use client";

import { useState, useEffect, useRef } from "react";
import { 
  LogOut, Settings, Globe, FileText, Plus, Trash2, Edit2, Save, Upload, X, Check,
  User, Lock, MessageSquare, Compass, Award, Shield, KeyRound, ArrowLeft, RefreshCw
} from "lucide-react";

export default function AdminPage() {
  const [authChecked, setAuthChecked] = useState(false);
  const [authenticated, setAuthenticated] = useState(false);
  const [username, setUsername] = useState("");
  
  // Login Form States
  const [loginUser, setLoginUser] = useState("");
  const [loginPass, setLoginPass] = useState("");
  const [loginError, setLoginError] = useState("");
  const [loginLoading, setLoginLoading] = useState(false);

  // Dashboard States
  const [activeTab, setActiveTab] = useState<"general" | "tours" | "blog" | "guides" | "testimonials" | "faqs" | "credentials">("general");
  const [db, setDb] = useState<any>(null);
  const [dbLoading, setDbLoading] = useState(true);
  const [dbError, setDbError] = useState("");

  // Editor States
  const [editingItem, setEditingItem] = useState<any>(null);
  const [isCreating, setIsCreating] = useState(false);
  const [editorError, setEditorError] = useState("");
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);

  // Credentials change states
  const [newUsername, setNewUsername] = useState("");
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [credSuccess, setCredSuccess] = useState("");
  const [credError, setCredError] = useState("");

  useEffect(() => {
    checkAuth();
  }, []);

  async function checkAuth() {
    try {
      const res = await fetch("/api/admin/check");
      const data = await res.json();
      if (data.authenticated) {
        setAuthenticated(true);
        setUsername(data.username);
        loadData();
      } else {
        setAuthenticated(false);
      }
    } catch {
      setAuthenticated(false);
    } finally {
      setAuthChecked(true);
    }
  }

  async function loadData() {
    setDbLoading(true);
    setDbError("");
    try {
      const res = await fetch("/api/admin/list");
      if (!res.ok) throw new Error("Erro ao carregar banco de dados.");
      const data = await res.json();
      setDb(data);
    } catch (err: any) {
      setDbError(err.message || "Erro desconhecido ao carregar dados.");
    } finally {
      setDbLoading(false);
    }
  }

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    setLoginError("");
    setLoginLoading(true);
    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username: loginUser, password: loginPass }),
      });
      const data = await res.json();
      if (res.ok && data.success) {
        setAuthenticated(true);
        setUsername(loginUser);
        loadData();
      } else {
        setLoginError(data.error || "Login ou senha incorretos.");
      }
    } catch {
      setLoginError("Erro de conexão com o servidor.");
    } finally {
      setLoginLoading(false);
    }
  }

  async function handleLogout() {
    try {
      await fetch("/api/admin/logout", { method: "POST" });
      setAuthenticated(false);
      setLoginPass("");
      setDb(null);
    } catch {
      // Ignora erro no logout
      setAuthenticated(false);
    }
  }

  async function handleImageUpload(e: React.ChangeEvent<HTMLInputElement>, callback: (url: string) => void) {
    if (!e.target.files || e.target.files.length === 0) return;
    const file = e.target.files[0];
    
    setUploading(true);
    const formData = new FormData();
    formData.append("file", file);

    try {
      const res = await fetch("/api/admin/upload", {
        method: "POST",
        body: formData,
      });
      const data = await res.json();
      if (res.ok && data.success) {
        callback(data.url);
      } else {
        alert("Erro no upload: " + (data.error || "Erro desconhecido"));
      }
    } catch {
      alert("Erro de conexão ao enviar imagem.");
    } finally {
      setUploading(false);
    }
  }

  async function handleSaveItem(type: string, slug: string | null, content: any) {
    setSaving(true);
    setEditorError("");
    try {
      const res = await fetch("/api/admin/save", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ type, slug, content }),
      });
      const data = await res.json();
      if (res.ok && data.success) {
        setEditingItem(null);
        setIsCreating(false);
        loadData();
        alert(`Salvo com sucesso! ${data.mode === "github" ? "As alterações foram enviadas para o GitHub e o site vai atualizar em menos de 2 minutos." : "Alteração salva localmente."}`);
      } else {
        setEditorError(data.error || "Erro ao salvar.");
        alert("Erro ao salvar: " + (data.error || "Erro desconhecido"));
      }
    } catch {
      setEditorError("Erro de rede ao salvar.");
      alert("Erro de rede ao salvar.");
    } finally {
      setSaving(false);
    }
  }

  async function handleDeleteItem(type: string, slug: string) {
    if (!confirm(`Tem certeza que deseja excluir o item "${slug}"?`)) return;
    
    setDbLoading(true);
    try {
      const res = await fetch("/api/admin/delete", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ type, slug }),
      });
      const data = await res.json();
      if (res.ok && data.success) {
        loadData();
        alert("Excluído com sucesso!");
      } else {
        alert("Erro ao excluir: " + (data.error || "Erro desconhecido"));
        setDbLoading(false);
      }
    } catch {
      alert("Erro de conexão ao excluir.");
      setDbLoading(false);
    }
  }

  async function handleChangeCredentials(e: React.FormEvent) {
    e.preventDefault();
    setCredError("");
    setCredSuccess("");

    if (!newUsername.trim()) {
      setCredError("Usuário não pode estar vazio.");
      return;
    }
    if (newPassword !== confirmPassword) {
      setCredError("As senhas novas não coincidem.");
      return;
    }

    try {
      // Primeiro valida a senha atual fazendo uma requisição rápida de login para o servidor
      const verifyRes = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username: username, password: currentPassword }),
      });
      if (!verifyRes.ok) {
        setCredError("Senha atual incorreta.");
        return;
      }

      // Se a senha atual estiver correta, grava as novas credenciais
      const res = await fetch("/api/admin/save", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: "credentials",
          slug: null,
          content: {
            username: newUsername.trim(),
            password: newPassword ? newPassword : currentPassword
          }
        }),
      });

      if (res.ok) {
        setCredSuccess("Credenciais atualizadas com sucesso! Por favor, faça login novamente.");
        setTimeout(() => {
          handleLogout();
        }, 2000);
      } else {
        const data = await res.json();
        setCredError(data.error || "Erro ao salvar credenciais.");
      }
    } catch {
      setCredError("Erro ao salvar credenciais no servidor.");
    }
  }

  if (!authChecked) {
    return (
      <div className="min-h-screen bg-[#070A13] flex items-center justify-center text-white">
        <div className="flex flex-col items-center gap-4">
          <RefreshCw className="w-8 h-8 animate-spin text-amber-500" />
          <p className="text-gray-400 text-sm">Carregando painel...</p>
        </div>
      </div>
    );
  }

  // RENDER: Login Page
  if (!authenticated) {
    return (
      <div className="min-h-screen bg-[#070A13] text-white flex items-center justify-center p-4 relative overflow-hidden">
        {/* Luzes decorativas de fundo */}
        <div className="absolute top-[-20%] left-[-10%] w-[500px] h-[500px] bg-amber-500/10 rounded-full blur-[120px]" />
        <div className="absolute bottom-[-20%] right-[-10%] w-[500px] h-[500px] bg-emerald-500/10 rounded-full blur-[120px]" />

        <div className="w-full max-w-md bg-white/5 backdrop-blur-xl border border-white/10 p-8 rounded-2xl shadow-2xl relative z-10">
          <div className="text-center mb-8">
            <img src="/logo.png" alt="Vem Também" className="h-16 mx-auto mb-4 object-contain brightness-0 invert" />
            <h2 className="text-xl font-bold text-white tracking-wide">Painel Administrativo</h2>
            <p className="text-xs text-gray-400 mt-1">Gerencie passeios, blog e contatos da agência</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-5">
            <div>
              <label className="block text-xs font-semibold text-gray-300 uppercase tracking-wider mb-2">Usuário</label>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-gray-400">
                  <User className="w-4 h-4" />
                </span>
                <input 
                  type="text" 
                  value={loginUser}
                  onChange={(e) => setLoginUser(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 bg-[#0B0F19] border border-white/10 rounded-xl focus:border-amber-500 focus:outline-none text-sm text-white placeholder-gray-500 transition"
                  placeholder="Nome de usuário"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-300 uppercase tracking-wider mb-2">Senha</label>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-gray-400">
                  <Lock className="w-4 h-4" />
                </span>
                <input 
                  type="password" 
                  value={loginPass}
                  onChange={(e) => setLoginPass(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 bg-[#0B0F19] border border-white/10 rounded-xl focus:border-amber-500 focus:outline-none text-sm text-white placeholder-gray-500 transition"
                  placeholder="••••••••"
                  required
                />
              </div>
            </div>

            {loginError && (
              <div className="bg-red-500/10 border border-red-500/20 text-red-400 text-xs p-3 rounded-lg text-center">
                {loginError}
              </div>
            )}

            <button 
              type="submit" 
              disabled={loginLoading}
              className="w-full py-3 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-black font-semibold rounded-xl text-sm transition-all shadow-lg shadow-amber-500/15 flex items-center justify-center gap-2 disabled:opacity-50"
            >
              {loginLoading ? (
                <RefreshCw className="w-4 h-4 animate-spin" />
              ) : (
                <>
                  <Shield className="w-4 h-4" />
                  <span>Entrar no Painel</span>
                </>
              )}
            </button>
          </form>

          <div className="text-center mt-6 text-[10px] text-gray-500">
            &copy; 2026 Vem Também Turismo • Todos os direitos reservados.
          </div>
        </div>
      </div>
    );
  }

  // RENDER: Dashboard Layout
  return (
    <div className="min-h-screen bg-[#070A13] text-white flex flex-col lg:flex-row">
      
      {/* SIDEBAR */}
      <aside className="w-full lg:w-64 bg-[#0B0F19] border-r border-white/5 flex flex-col flex-shrink-0">
        <div className="p-6 border-b border-white/5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img src="/logo.png" alt="Vem Também" className="h-8 object-contain brightness-0 invert" />
            <span className="text-xs font-bold text-amber-500 uppercase tracking-widest">Painel</span>
          </div>
          <button 
            onClick={handleLogout}
            title="Sair"
            className="lg:hidden text-gray-400 hover:text-red-400 transition"
          >
            <LogOut className="w-5 h-5" />
          </button>
        </div>

        <nav className="flex-1 p-4 space-y-1">
          <button
            onClick={() => { setActiveTab("general"); setEditingItem(null); setIsCreating(false); }}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition ${
              activeTab === "general" ? "bg-amber-500/10 text-amber-400 border border-amber-500/20" : "text-gray-400 hover:bg-white/5 hover:text-white border border-transparent"
            }`}
          >
            <Settings className="w-4 h-4" />
            <span>Configurações</span>
          </button>
          
          <button
            onClick={() => { setActiveTab("tours"); setEditingItem(null); setIsCreating(false); }}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition ${
              activeTab === "tours" ? "bg-amber-500/10 text-amber-400 border border-amber-500/20" : "text-gray-400 hover:bg-white/5 hover:text-white border border-transparent"
            }`}
          >
            <Compass className="w-4 h-4" />
            <span>Passeios</span>
          </button>

          <button
            onClick={() => { setActiveTab("blog"); setEditingItem(null); setIsCreating(false); }}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition ${
              activeTab === "blog" ? "bg-amber-500/10 text-amber-400 border border-amber-500/20" : "text-gray-400 hover:bg-white/5 hover:text-white border border-transparent"
            }`}
          >
            <FileText className="w-4 h-4" />
            <span>Blog</span>
          </button>

          <button
            onClick={() => { setActiveTab("guides"); setEditingItem(null); setIsCreating(false); }}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition ${
              activeTab === "guides" ? "bg-amber-500/10 text-amber-400 border border-amber-500/20" : "text-gray-400 hover:bg-white/5 hover:text-white border border-transparent"
            }`}
          >
            <Globe className="w-4 h-4" />
            <span>Guias SEO Local</span>
          </button>

          <button
            onClick={() => { setActiveTab("testimonials"); setEditingItem(null); setIsCreating(false); }}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition ${
              activeTab === "testimonials" ? "bg-amber-500/10 text-amber-400 border border-amber-500/20" : "text-gray-400 hover:bg-white/5 hover:text-white border border-transparent"
            }`}
          >
            <Award className="w-4 h-4" />
            <span>Depoimentos</span>
          </button>

          <button
            onClick={() => { setActiveTab("faqs"); setEditingItem(null); setIsCreating(false); }}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition ${
              activeTab === "faqs" ? "bg-amber-500/10 text-amber-400 border border-amber-500/20" : "text-gray-400 hover:bg-white/5 hover:text-white border border-transparent"
            }`}
          >
            <MessageSquare className="w-4 h-4" />
            <span>FAQs</span>
          </button>

          <button
            onClick={() => { setActiveTab("credentials"); setEditingItem(null); setIsCreating(false); }}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition ${
              activeTab === "credentials" ? "bg-amber-500/10 text-amber-400 border border-amber-500/20" : "text-gray-400 hover:bg-white/5 hover:text-white border border-transparent"
            }`}
          >
            <KeyRound className="w-4 h-4" />
            <span>Mudar Senha</span>
          </button>
        </nav>

        <div className="p-4 border-t border-white/5 hidden lg:block">
          <div className="flex items-center justify-between bg-[#070A13] p-3 rounded-xl border border-white/5">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span className="text-xs text-gray-400 truncate max-w-[120px]">{username}</span>
            </div>
            <button 
              onClick={handleLogout}
              className="text-gray-400 hover:text-red-400 transition"
              title="Sair"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </div>
      </aside>

      {/* MAIN CONTAINER */}
      <main className="flex-1 flex flex-col min-w-0 bg-[#070A13] overflow-y-auto">
        <header className="bg-[#0B0F19] lg:bg-transparent border-b border-white/5 p-6 flex items-center justify-between lg:justify-end">
          <h1 className="text-lg font-bold text-white lg:hidden">
            {activeTab === "general" && "Configurações"}
            {activeTab === "tours" && "Passeios"}
            {activeTab === "blog" && "Blog"}
            {activeTab === "guides" && "Guias SEO"}
            {activeTab === "testimonials" && "Depoimentos"}
            {activeTab === "faqs" && "FAQs"}
            {activeTab === "credentials" && "Mudar Senha"}
          </h1>
          <div className="text-xs text-gray-400 hidden lg:block">
            Agência: <span className="text-white font-semibold">Vem Também Turismo</span>
          </div>
        </header>

        <div className="p-6 max-w-6xl w-full mx-auto flex-1">
          {dbLoading ? (
            <div className="h-64 flex items-center justify-center">
              <div className="flex flex-col items-center gap-3">
                <RefreshCw className="w-6 h-6 animate-spin text-amber-500" />
                <span className="text-sm text-gray-400">Buscando dados no servidor...</span>
              </div>
            </div>
          ) : dbError ? (
            <div className="bg-red-500/10 border border-red-500/20 text-red-400 p-6 rounded-2xl max-w-md mx-auto text-center space-y-4">
              <h3 className="font-bold">Erro de Carregamento</h3>
              <p className="text-xs text-gray-400">{dbError}</p>
              <button 
                onClick={loadData}
                className="px-4 py-2 bg-red-500 text-white rounded-xl text-xs hover:bg-red-600 transition"
              >
                Tentar Novamente
              </button>
            </div>
          ) : (
            <div className="space-y-6">
              
              {/* TAB 1: GENERAL CONFIGS */}
              {activeTab === "general" && !editingItem && (
                <GeneralConfigTab company={db.company} onSave={(data) => handleSaveItem("company", null, data)} saving={saving} />
              )}

              {/* TAB 2: TOURS (PASSEIOS) */}
              {activeTab === "tours" && (
                <ToursTab 
                  experiences={db.experiences} 
                  editingItem={editingItem}
                  isCreating={isCreating}
                  onEdit={(item) => { setEditingItem(item); setIsCreating(false); }}
                  onCreate={() => { 
                    setEditingItem({
                      title: "", slug: "", duration: "", difficulty: "Leve", category: "historico",
                      shortDescription: "", description: "", included: [], image: "", faqCategory: "geral",
                      gallery: []
                    });
                    setIsCreating(true);
                  }}
                  onCancel={() => { setEditingItem(null); setIsCreating(false); }}
                  onSave={(slug, data) => handleSaveItem("experience", slug, data)}
                  onDelete={(slug) => handleDeleteItem("experience", slug)}
                  onImageUpload={handleImageUpload}
                  saving={saving}
                  uploading={uploading}
                />
              )}

              {/* TAB 3: BLOG ARTICLES */}
              {activeTab === "blog" && (
                <BlogTab 
                  posts={db.blogPosts}
                  editingItem={editingItem}
                  isCreating={isCreating}
                  onEdit={(item) => { setEditingItem(item); setIsCreating(false); }}
                  onCreate={() => {
                    setEditingItem({
                      slug: "",
                      metadata: { title: "", date: new Date().toISOString().split("T")[0], readTime: "5 min de leitura", category: "sao-joao-del-rei", image: "", excerpt: "", keywords: "", relatedRouteSlug: "caca-ao-tesouro" },
                      body: ""
                    });
                    setIsCreating(true);
                  }}
                  onCancel={() => { setEditingItem(null); setIsCreating(false); }}
                  onSave={(slug, data) => handleSaveItem("blog", slug, data)}
                  onDelete={(slug) => handleDeleteItem("blog", slug)}
                  onImageUpload={handleImageUpload}
                  saving={saving}
                  uploading={uploading}
                />
              )}

              {/* TAB 4: SEO LOCAL GUIDES */}
              {activeTab === "guides" && (
                <GuidesTab 
                  guides={db.guides}
                  editingItem={editingItem}
                  isCreating={isCreating}
                  onEdit={(item) => { setEditingItem(item); setIsCreating(false); }}
                  onCreate={() => {
                    setEditingItem({
                      slug: "",
                      metadata: { title: "", date: new Date().toISOString().split("T")[0], readTime: "8 min de leitura", category: "guias", image: "", excerpt: "", keywords: "", relatedRouteSlug: "caca-ao-tesouro" },
                      body: ""
                    });
                    setIsCreating(true);
                  }}
                  onCancel={() => { setEditingItem(null); setIsCreating(false); }}
                  onSave={(slug, data) => handleSaveItem("guide", slug, data)}
                  onDelete={(slug) => handleDeleteItem("guide", slug)}
                  onImageUpload={handleImageUpload}
                  saving={saving}
                  uploading={uploading}
                />
              )}

              {/* TAB 5: TESTIMONIALS */}
              {activeTab === "testimonials" && (
                <TestimonialsTab 
                  testimonials={db.testimonials}
                  onSave={(data) => handleSaveItem("testimonials", null, data)}
                  saving={saving}
                />
              )}

              {/* TAB 6: FAQS */}
              {activeTab === "faqs" && (
                <FaqsTab 
                  faqs={db.faqs}
                  onSave={(data) => handleSaveItem("faqs", null, data)}
                  saving={saving}
                />
              )}

              {/* TAB 7: CREDENTIALS */}
              {activeTab === "credentials" && (
                <div className="max-w-md mx-auto bg-[#0B0F19] border border-white/5 rounded-2xl p-6 shadow-xl space-y-6">
                  <div>
                    <h2 className="text-lg font-bold text-white">Alterar Credenciais de Acesso</h2>
                    <p className="text-xs text-gray-400 mt-1">Mude o nome do usuário e senha do painel</p>
                  </div>

                  <form onSubmit={handleChangeCredentials} className="space-y-4">
                    <div>
                      <label className="block text-xs font-semibold text-gray-400 mb-2">Novo Usuário</label>
                      <input 
                        type="text" 
                        value={newUsername}
                        onChange={(e) => setNewUsername(e.target.value)}
                        className="w-full px-4 py-2.5 bg-[#070A13] border border-white/10 rounded-xl text-sm focus:border-amber-500 focus:outline-none"
                        placeholder="Novo login"
                        required
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-gray-400 mb-2">Senha Atual</label>
                      <input 
                        type="password" 
                        value={currentPassword}
                        onChange={(e) => setCurrentPassword(e.target.value)}
                        className="w-full px-4 py-2.5 bg-[#070A13] border border-white/10 rounded-xl text-sm focus:border-amber-500 focus:outline-none"
                        placeholder="Digite a senha antiga"
                        required
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-gray-400 mb-2">Nova Senha</label>
                      <input 
                        type="password" 
                        value={newPassword}
                        onChange={(e) => setNewPassword(e.target.value)}
                        className="w-full px-4 py-2.5 bg-[#070A13] border border-white/10 rounded-xl text-sm focus:border-amber-500 focus:outline-none"
                        placeholder="Mínimo 6 caracteres"
                        required
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-gray-400 mb-2">Confirmar Nova Senha</label>
                      <input 
                        type="password" 
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        className="w-full px-4 py-2.5 bg-[#070A13] border border-white/10 rounded-xl text-sm focus:border-amber-500 focus:outline-none"
                        placeholder="Repita a nova senha"
                        required
                      />
                    </div>

                    {credError && (
                      <div className="bg-red-500/10 border border-red-500/20 text-red-400 text-xs p-3 rounded-lg text-center">
                        {credError}
                      </div>
                    )}

                    {credSuccess && (
                      <div className="bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs p-3 rounded-lg text-center font-medium">
                        {credSuccess}
                      </div>
                    )}

                    <button 
                      type="submit" 
                      className="w-full py-2.5 bg-amber-500 hover:bg-amber-600 text-black font-semibold rounded-xl text-xs transition"
                    >
                      Salvar Credenciais
                    </button>
                  </form>
                </div>
              )}

            </div>
          )}
        </div>
      </main>
    </div>
  );
}

// ==========================================
// SUBCOMPONENTS: TABS EDITORS
// ==========================================

// Helper: Componente de Upload de Imagem Visual (Drag & Drop + Clique)
function ImageUploader({
  value,
  onChange,
  onImageUpload,
  uploading,
  label = "Imagem (URL ou Upload)"
}: {
  value: string;
  onChange: (val: string) => void;
  onImageUpload: (e: any, cb: (u: string) => void) => void;
  uploading: boolean;
  label?: string;
}) {
  const [isDragOver, setIsDragOver] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(true);
  };

  const handleDragLeave = () => {
    setIsDragOver(false);
  };

  const handleDrop = async (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      const file = e.dataTransfer.files[0];
      await triggerUpload(file);
    }
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      const file = e.target.files[0];
      await triggerUpload(file);
    }
  };

  const triggerUpload = async (file: File) => {
    const event = {
      target: {
        files: [file]
      }
    };
    onImageUpload(event, onChange);
  };

  return (
    <div className="md:col-span-2">
      <label className="block text-xs font-semibold text-gray-400 mb-1.5">{label}</label>
      
      <div 
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        onClick={() => fileInputRef.current?.click()}
        className={`relative h-44 rounded-2xl border-2 border-dashed flex flex-col items-center justify-center cursor-pointer overflow-hidden transition-all duration-300 ${
          isDragOver 
            ? "border-amber-500 bg-amber-500/5 shadow-inner" 
            : value 
              ? "border-white/10 hover:border-white/20 bg-white/2" 
              : "border-white/10 hover:border-amber-500/30 hover:bg-white/2"
        }`}
      >
        <input 
          type="file" 
          ref={fileInputRef} 
          onChange={handleFileChange} 
          className="hidden" 
          accept="image/*" 
        />
        
        {uploading ? (
          <div className="flex flex-col items-center gap-2 text-amber-500">
            <RefreshCw className="w-8 h-8 animate-spin" />
            <span className="text-xs font-medium animate-pulse">Enviando imagem do computador...</span>
          </div>
        ) : value ? (
          <>
            <img src={value} alt="Preview" className="absolute inset-0 w-full h-full object-cover opacity-60 hover:scale-105 transition-all duration-500" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent flex flex-col justify-end p-4">
              <span className="text-xs font-semibold text-white truncate max-w-full">Caminho da Imagem: {value}</span>
              <span className="text-[10px] text-amber-400 font-semibold mt-1 flex items-center gap-1">
                <Upload className="w-3.5 h-3.5" /> Arraste outra foto ou clique para alterar do PC
              </span>
            </div>
          </>
        ) : (
          <div className="flex flex-col items-center gap-3 text-gray-400 p-6 text-center">
            <div className="p-3 bg-white/5 rounded-full border border-white/5">
              <Upload className="w-6 h-6 text-gray-300" />
            </div>
            <div>
              <p className="text-sm font-semibold text-white">Arraste uma foto do seu computador aqui</p>
              <p className="text-xs text-gray-500 mt-1">ou clique para navegar nos seus arquivos</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

// TAB 1: GENERAL CONFIG
function GeneralConfigTab({ company, onSave, saving }: { company: any; onSave: (data: any) => void; saving: boolean }) {
  const [data, setData] = useState(company);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(data);
  };

  const updateField = (key: string, val: any) => {
    setData((prev: any) => ({ ...prev, [key]: val }));
  };

  return (
    <form onSubmit={handleSubmit} className="bg-[#0B0F19] border border-white/5 rounded-2xl p-6 shadow-xl space-y-6">
      <div className="flex items-center justify-between border-b border-white/5 pb-4">
        <div>
          <h2 className="text-lg font-bold">Configurações Gerais e Contatos</h2>
          <p className="text-xs text-gray-400">Informações gerais exibidas no cabeçalho, rodapé e SEO.</p>
        </div>
        <button 
          type="submit" 
          disabled={saving}
          className="px-4 py-2 bg-amber-500 hover:bg-amber-600 disabled:opacity-50 text-black font-semibold rounded-xl text-xs flex items-center gap-1.5 transition"
        >
          {saving ? <RefreshCw className="w-3.5 h-3.5 animate-spin" /> : <Save className="w-3.5 h-3.5" />}
          <span>Salvar Configurações</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div>
          <label className="block text-xs font-semibold text-gray-400 mb-1.5">Nome da Empresa</label>
          <input type="text" value={data.name} onChange={(e) => updateField("name", e.target.value)} className="w-full px-4 py-2 bg-[#070A13] border border-white/10 rounded-xl text-sm focus:border-amber-500 focus:outline-none" required />
        </div>
        <div>
          <label className="block text-xs font-semibold text-gray-400 mb-1.5">Slogan / Frase de Destaque</label>
          <input type="text" value={data.slogan} onChange={(e) => updateField("slogan", e.target.value)} className="w-full px-4 py-2 bg-[#070A13] border border-white/10 rounded-xl text-sm focus:border-amber-500 focus:outline-none" required />
        </div>
        <div className="md:col-span-2">
          <label className="block text-xs font-semibold text-gray-400 mb-1.5">Descrição Curta (SEO)</label>
          <textarea value={data.description} onChange={(e) => updateField("description", e.target.value)} rows={3} className="w-full px-4 py-2 bg-[#070A13] border border-white/10 rounded-xl text-sm focus:border-amber-500 focus:outline-none" required />
        </div>

        <div>
          <label className="block text-xs font-semibold text-gray-400 mb-1.5">WhatsApp (Apenas números com DDD. Ex: 32988887777)</label>
          <input type="text" value={data.whatsappNumber} onChange={(e) => updateField("whatsappNumber", e.target.value)} className="w-full px-4 py-2 bg-[#070A13] border border-white/10 rounded-xl text-sm focus:border-amber-500 focus:outline-none" required />
        </div>
        <div>
          <label className="block text-xs font-semibold text-gray-400 mb-1.5">WhatsApp Link Completo</label>
          <input type="text" value={data.whatsappLink} onChange={(e) => updateField("whatsappLink", e.target.value)} className="w-full px-4 py-2 bg-[#070A13] border border-white/10 rounded-xl text-sm focus:border-amber-500 focus:outline-none" required />
        </div>
        <div className="md:col-span-2">
          <label className="block text-xs font-semibold text-gray-400 mb-1.5">Mensagem Padrão de WhatsApp</label>
          <input type="text" value={data.whatsappMessageDefault} onChange={(e) => updateField("whatsappMessageDefault", e.target.value)} className="w-full px-4 py-2 bg-[#070A13] border border-white/10 rounded-xl text-sm focus:border-amber-500 focus:outline-none" />
        </div>

        <div>
          <label className="block text-xs font-semibold text-gray-400 mb-1.5">Email Oficial</label>
          <input type="email" value={data.email} onChange={(e) => updateField("email", e.target.value)} className="w-full px-4 py-2 bg-[#070A13] border border-white/10 rounded-xl text-sm focus:border-amber-500 focus:outline-none" required />
        </div>
        <div>
          <label className="block text-xs font-semibold text-gray-400 mb-1.5">Telefone Comercial (Exibição)</label>
          <input type="text" value={data.phone} onChange={(e) => updateField("phone", e.target.value)} className="w-full px-4 py-2 bg-[#070A13] border border-white/10 rounded-xl text-sm focus:border-amber-500 focus:outline-none" />
        </div>

        <div>
          <label className="block text-xs font-semibold text-gray-400 mb-1.5">Link do Instagram</label>
          <input type="text" value={data.instagram} onChange={(e) => updateField("instagram", e.target.value)} className="w-full px-4 py-2 bg-[#070A13] border border-white/10 rounded-xl text-sm focus:border-amber-500 focus:outline-none" />
        </div>
        <div>
          <label className="block text-xs font-semibold text-gray-400 mb-1.5">Usuário do Instagram (Com @)</label>
          <input type="text" value={data.instagramUser} onChange={(e) => updateField("instagramUser", e.target.value)} className="w-full px-4 py-2 bg-[#070A13] border border-white/10 rounded-xl text-sm focus:border-amber-500 focus:outline-none" />
        </div>

        <div>
          <label className="block text-xs font-semibold text-gray-400 mb-1.5">Link TripAdvisor</label>
          <input type="text" value={data.tripAdvisor} onChange={(e) => updateField("tripAdvisor", e.target.value)} className="w-full px-4 py-2 bg-[#070A13] border border-white/10 rounded-xl text-sm focus:border-amber-500 focus:outline-none" />
        </div>
        <div>
          <label className="block text-xs font-semibold text-gray-400 mb-1.5">Link API do Behold.so (Fotos Instagram automático)</label>
          <input type="text" value={data.beholdFeedUrl || ""} onChange={(e) => updateField("beholdFeedUrl", e.target.value)} className="w-full px-4 py-2 bg-[#070A13] border border-white/10 rounded-xl text-sm focus:border-amber-500 focus:outline-none" placeholder="Opcional. Ex: https://feeds.behold.so/..." />
        </div>

        <div>
          <label className="block text-xs font-semibold text-gray-400 mb-1.5">Nota Avaliação Google (Ex: 4.9)</label>
          <input type="number" step="0.1" value={data.googleRating.score} onChange={(e) => updateField("googleRating", { ...data.googleRating, score: parseFloat(e.target.value) })} className="w-full px-4 py-2 bg-[#070A13] border border-white/10 rounded-xl text-sm focus:border-amber-500 focus:outline-none" required />
        </div>
        <div>
          <label className="block text-xs font-semibold text-gray-400 mb-1.5">Total Avaliações Google</label>
          <input type="number" value={data.googleRating.count} onChange={(e) => updateField("googleRating", { ...data.googleRating, count: parseInt(e.target.value) })} className="w-full px-4 py-2 bg-[#070A13] border border-white/10 rounded-xl text-sm focus:border-amber-500 focus:outline-none" required />
        </div>
      </div>
    </form>
  );
}

// TAB 2: TOURS TAB
function ToursTab({ 
  experiences, editingItem, isCreating, onEdit, onCreate, onCancel, onSave, onDelete, onImageUpload, saving, uploading 
}: {
  experiences: any[]; editingItem: any; isCreating: boolean; onEdit: (item: any) => void; onCreate: () => void;
  onCancel: () => void; onSave: (slug: string, data: any) => void; onDelete: (slug: string) => void;
  onImageUpload: (e: any, cb: (u: string) => void) => void; saving: boolean; uploading: boolean;
}) {
  const [formData, setFormData] = useState<any>(editingItem);
  const [newIncluded, setNewIncluded] = useState("");

  useEffect(() => {
    setFormData(editingItem);
  }, [editingItem]);

  if (!editingItem || !formData) {
    return (
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg font-bold">Gerenciamento de Passeios e Roteiros</h2>
            <p className="text-xs text-gray-400">Edite, exclua ou crie roteiros turísticos completos.</p>
          </div>
          <button 
            onClick={onCreate}
            className="px-4 py-2 bg-amber-500 hover:bg-amber-600 text-black font-semibold rounded-xl text-xs flex items-center gap-1 transition animate-pulse"
          >
            <Plus className="w-4 h-4" />
            <span>Criar Novo Roteiro</span>
          </button>
        </div>

        <div className="bg-[#0B0F19] border border-white/5 rounded-2xl overflow-hidden shadow-xl">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-white/5 bg-white/2 text-xs font-semibold text-gray-400">
                <th className="p-4">Roteiro</th>
                <th className="p-4">Duração</th>
                <th className="p-4">Dificuldade</th>
                <th className="p-4">Categoria</th>
                <th className="p-4 text-right">Ações</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5 text-sm">
              {experiences.map((item: any) => (
                <tr key={item.slug} className="hover:bg-white/2 transition">
                  <td className="p-4 flex items-center gap-3">
                    <img src={item.image || "/images/placeholder.jpg"} alt="" className="w-10 h-10 rounded-lg object-cover" />
                    <div>
                      <span className="font-semibold block">{item.title}</span>
                      <span className="text-xs text-gray-500">/{item.slug}</span>
                    </div>
                  </td>
                  <td className="p-4">{item.duration}</td>
                  <td className="p-4">
                    <span className="px-2 py-0.5 rounded-md bg-white/5 text-xs">{item.difficulty || "Leve"}</span>
                  </td>
                  <td className="p-4 uppercase text-xs font-medium text-amber-400">{item.category}</td>
                  <td className="p-4 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <button onClick={() => onEdit(item)} className="p-1.5 hover:bg-white/5 rounded-lg text-gray-400 hover:text-white transition">
                        <Edit2 className="w-4 h-4" />
                      </button>
                      <button onClick={() => onDelete(item.slug)} className="p-1.5 hover:bg-red-500/10 rounded-lg text-gray-400 hover:text-red-400 transition">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    );
  }

  // Edit Mode Form
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(isCreating ? formData.slug : editingItem.slug, formData);
  };

  const updateField = (key: string, val: any) => {
    setFormData((prev: any) => ({ ...prev, [key]: val }));
  };

  const addIncluded = () => {
    if (!newIncluded.trim()) return;
    updateField("included", [...(formData.included || []), newIncluded.trim()]);
    setNewIncluded("");
  };

  const removeIncluded = (idx: number) => {
    const arr = [...(formData.included || [])];
    arr.splice(idx, 1);
    updateField("included", arr);
  };

  return (
    <form onSubmit={handleSubmit} className="bg-[#0B0F19] border border-white/5 rounded-2xl p-6 shadow-xl space-y-6">
      <div className="flex items-center justify-between border-b border-white/5 pb-4">
        <div className="flex items-center gap-3">
          <button type="button" onClick={onCancel} className="p-1.5 bg-white/5 rounded-lg hover:bg-white/10 text-gray-400 hover:text-white transition">
            <ArrowLeft className="w-4 h-4" />
          </button>
          <div>
            <h2 className="text-lg font-bold">{isCreating ? "Novo Roteiro Turístico" : `Editar: ${editingItem.title}`}</h2>
            <p className="text-xs text-gray-400">Preencha todos os campos do roteiro abaixo.</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button type="button" onClick={onCancel} className="px-3 py-1.5 bg-white/5 hover:bg-white/10 text-gray-300 rounded-xl text-xs font-semibold transition">
            Cancelar
          </button>
          <button 
            type="submit" 
            disabled={saving}
            className="px-4 py-1.5 bg-amber-500 hover:bg-amber-600 disabled:opacity-50 text-black font-semibold rounded-xl text-xs flex items-center gap-1 transition"
          >
            {saving ? <RefreshCw className="w-3.5 h-3.5 animate-spin" /> : <Save className="w-3.5 h-3.5" />}
            <span>Salvar Roteiro</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div>
          <label className="block text-xs font-semibold text-gray-400 mb-1.5">Título do Roteiro</label>
          <input type="text" value={formData.title} onChange={(e) => updateField("title", e.target.value)} className="w-full px-4 py-2 bg-[#070A13] border border-white/10 rounded-xl text-sm focus:border-amber-500" required />
        </div>
        <div>
          <label className="block text-xs font-semibold text-gray-400 mb-1.5">Slug da URL (Único. Ex: caca-ao-tesouro)</label>
          <input type="text" value={formData.slug} onChange={(e) => updateField("slug", e.target.value.toLowerCase().replace(/[^a-z0-9-]/g, ""))} disabled={!isCreating} className="w-full px-4 py-2 bg-[#070A13] border border-white/10 rounded-xl text-sm focus:border-amber-500 disabled:opacity-50" required />
        </div>

        <div>
          <label className="block text-xs font-semibold text-gray-400 mb-1.5">Duração (Ex: 3 a 4 horas)</label>
          <input type="text" value={formData.duration} onChange={(e) => updateField("duration", e.target.value)} className="w-full px-4 py-2 bg-[#070A13] border border-white/10 rounded-xl text-sm focus:border-amber-500" required />
        </div>
        <div>
          <label className="block text-xs font-semibold text-gray-400 mb-1.5">Preço (Ex: Sob consulta, R$ 150 por pessoa)</label>
          <input type="text" value={formData.price || ""} onChange={(e) => updateField("price", e.target.value)} className="w-full px-4 py-2 bg-[#070A13] border border-white/10 rounded-xl text-sm focus:border-amber-500" placeholder="Ex: Sob consulta, R$ 150 por pessoa" />
        </div>

        <div>
          <label className="block text-xs font-semibold text-gray-400 mb-1.5">Dificuldade</label>
          <input type="text" value={formData.difficulty || ""} onChange={(e) => updateField("difficulty", e.target.value)} className="w-full px-4 py-2 bg-[#070A13] border border-white/10 rounded-xl text-sm focus:border-amber-500" placeholder="Ex: Leve, Moderada, Avançada" />
        </div>
        <div>
          <label className="block text-xs font-semibold text-gray-400 mb-1.5">Categoria do Passeio</label>
          <select value={formData.category} onChange={(e) => updateField("category", e.target.value)} className="w-full px-4 py-2 bg-[#070A13] border border-white/10 rounded-xl text-sm focus:border-amber-500">
            <option value="historico">Histórico / Cultural</option>
            <option value="ecoturismo">Ecoturismo / Aventura</option>
            <option value="familiar">Familiar / Crianças</option>
            <option value="religioso">Turismo Religioso</option>
            <option value="customizado">Roteiro Personalizado</option>
          </select>
        </div>

        <div>
          <label className="block text-xs font-semibold text-gray-400 mb-1.5">Categoria de FAQ vinculada</label>
          <select value={formData.faqCategory} onChange={(e) => updateField("faqCategory", e.target.value)} className="w-full px-4 py-2 bg-[#070A13] border border-white/10 rounded-xl text-sm focus:border-amber-500">
            <option value="geral">FAQs Geral</option>
            <option value="caca-ao-tesouro">Caça ao Tesouro</option>
            <option value="serra">Serra de São José</option>
            <option value="maria-fumaca">Maria Fumaça / Trem</option>
          </select>
        </div>

        <ImageUploader 
          value={formData.image} 
          onChange={(url) => updateField("image", url)} 
          onImageUpload={onImageUpload} 
          uploading={uploading} 
          label="Imagem do Passeio (Arraste uma foto ou clique para fazer upload)"
        />

        <div className="md:col-span-2">
          <label className="block text-xs font-semibold text-gray-400 mb-1.5">Descrição Curta (Cards)</label>
          <textarea value={formData.shortDescription} onChange={(e) => updateField("shortDescription", e.target.value)} rows={2} className="w-full px-4 py-2 bg-[#070A13] border border-white/10 rounded-xl text-sm focus:border-amber-500" required />
        </div>

        <div className="md:col-span-2">
          <label className="block text-xs font-semibold text-gray-400 mb-1.5">Descrição Detalhada do Roteiro</label>
          <textarea value={formData.description} onChange={(e) => updateField("description", e.target.value)} rows={6} className="w-full px-4 py-2 bg-[#070A13] border border-white/10 rounded-xl text-sm focus:border-amber-500" required />
        </div>

        {/* INCLUDED LIST */}
        <div className="md:col-span-2 border-t border-white/5 pt-4">
          <label className="block text-xs font-semibold text-gray-400 mb-1.5">Benefícios Inclusos no Roteiro</label>
          <div className="flex gap-2 mb-3">
            <input 
              type="text" 
              value={newIncluded} 
              onChange={(e) => setNewIncluded(e.target.value)} 
              className="flex-1 px-4 py-2 bg-[#070A13] border border-white/10 rounded-xl text-sm focus:border-amber-500" 
              placeholder="Ex: Água e frutas de cortesia"
            />
            <button 
              type="button" 
              onClick={addIncluded}
              className="px-4 py-2 bg-amber-500/10 hover:bg-amber-500/20 text-amber-400 font-semibold rounded-xl text-xs flex items-center gap-1 border border-amber-500/20"
            >
              <Plus className="w-4 h-4" />
              Adicionar
            </button>
          </div>

          <ul className="space-y-2">
            {(formData.included || []).map((item: string, idx: number) => (
              <li key={idx} className="flex items-center justify-between bg-[#070A13] p-3 rounded-xl border border-white/5">
                <span className="text-sm">{item}</span>
                <button type="button" onClick={() => removeIncluded(idx)} className="text-gray-400 hover:text-red-400 p-1">
                  <X className="w-4 h-4" />
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* GALERIA DE FOTOS */}
        <div className="md:col-span-2 border-t border-white/5 pt-4">
          <label className="block text-xs font-semibold text-gray-400 mb-1.5">Galeria de Imagens do Roteiro (Exibida no detalhe do passeio)</label>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-3">
            {(formData.gallery || []).map((imgUrl: string, idx: number) => (
              <div key={idx} className="relative aspect-video bg-[#070A13] border border-white/10 rounded-xl overflow-hidden group">
                <img src={imgUrl} alt={`Galeria ${idx}`} className="w-full h-full object-cover" />
                <button
                  type="button"
                  onClick={() => {
                    const newGallery = [...(formData.gallery || [])];
                    newGallery.splice(idx, 1);
                    updateField("gallery", newGallery);
                  }}
                  className="absolute top-1.5 right-1.5 p-1 bg-red-600 hover:bg-red-700 text-white rounded-full opacity-80 hover:opacity-100 transition shadow-md cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}
            
            {/* Botão de upload de nova imagem na galeria */}
            <div className="relative aspect-video bg-[#070A13] hover:bg-white/5 border border-dashed border-white/20 hover:border-amber-500 rounded-xl flex flex-col items-center justify-center cursor-pointer transition group">
              <input
                type="file"
                accept="image/*"
                onChange={(e) => {
                  if (e.target.files && e.target.files.length > 0) {
                    onImageUpload(e, (url) => {
                      const newGallery = [...(formData.gallery || []), url];
                      updateField("gallery", newGallery);
                    });
                  }
                }}
                className="absolute inset-0 opacity-0 cursor-pointer"
              />
              <Plus className="w-6 h-6 text-gray-400 group-hover:text-amber-500 mb-1" />
              <span className="text-[10px] text-gray-400">Nova Foto</span>
            </div>
          </div>
        </div>
      </div>
    </form>
  );
}

// TAB 3: BLOG ARTICLES TAB
function BlogTab({ 
  posts, editingItem, isCreating, onEdit, onCreate, onCancel, onSave, onDelete, onImageUpload, saving, uploading 
}: {
  posts: any[]; editingItem: any; isCreating: boolean; onEdit: (item: any) => void; onCreate: () => void;
  onCancel: () => void; onSave: (slug: string, data: any) => void; onDelete: (slug: string) => void;
  onImageUpload: (e: any, cb: (u: string) => void) => void; saving: boolean; uploading: boolean;
}) {
  const [formData, setFormData] = useState<any>(editingItem);

  useEffect(() => {
    setFormData(editingItem);
  }, [editingItem]);

  if (!editingItem || !formData) {
    return (
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg font-bold">Artigos do Blog</h2>
            <p className="text-xs text-gray-400">Publique novidades, dicas de viagens e roteiros na região.</p>
          </div>
          <button 
            onClick={onCreate}
            className="px-4 py-2 bg-amber-500 hover:bg-amber-600 text-black font-semibold rounded-xl text-xs flex items-center gap-1 transition"
          >
            <Plus className="w-4 h-4" />
            <span>Criar Artigo</span>
          </button>
        </div>

        <div className="bg-[#0B0F19] border border-white/5 rounded-2xl overflow-hidden shadow-xl">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-white/5 bg-white/2 text-xs font-semibold text-gray-400">
                <th className="p-4">Artigo</th>
                <th className="p-4">Data</th>
                <th className="p-4">Leitura</th>
                <th className="p-4">Categoria</th>
                <th className="p-4 text-right">Ações</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5 text-sm">
              {posts.map((item: any) => (
                <tr key={item.slug} className="hover:bg-white/2 transition">
                  <td className="p-4 flex items-center gap-3">
                    <img src={item.metadata.image || "/images/placeholder.jpg"} alt="" className="w-10 h-10 rounded-lg object-cover" />
                    <div>
                      <span className="font-semibold block">{item.metadata.title}</span>
                      <span className="text-xs text-gray-500">/{item.slug}</span>
                    </div>
                  </td>
                  <td className="p-4">{item.metadata.date}</td>
                  <td className="p-4">{item.metadata.readTime}</td>
                  <td className="p-4 capitalize text-xs text-amber-400">{item.metadata.category}</td>
                  <td className="p-4 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <button onClick={() => onEdit(item)} className="p-1.5 hover:bg-white/5 rounded-lg text-gray-400 hover:text-white transition">
                        <Edit2 className="w-4 h-4" />
                      </button>
                      <button onClick={() => onDelete(item.slug)} className="p-1.5 hover:bg-red-500/10 rounded-lg text-gray-400 hover:text-red-400 transition">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    );
  }

  // Edit Mode
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(isCreating ? formData.slug : editingItem.slug, formData);
  };

  const updateMeta = (key: string, val: any) => {
    setFormData((prev: any) => ({
      ...prev,
      metadata: { ...prev.metadata, [key]: val }
    }));
  };

  return (
    <form onSubmit={handleSubmit} className="bg-[#0B0F19] border border-white/5 rounded-2xl p-6 shadow-xl space-y-6">
      <div className="flex items-center justify-between border-b border-white/5 pb-4">
        <div className="flex items-center gap-3">
          <button type="button" onClick={onCancel} className="p-1.5 bg-white/5 rounded-lg hover:bg-white/10 text-gray-400 hover:text-white transition">
            <ArrowLeft className="w-4 h-4" />
          </button>
          <div>
            <h2 className="text-lg font-bold">{isCreating ? "Novo Artigo" : `Editar Artigo`}</h2>
            <p className="text-xs text-gray-400">Preencha os dados e escreva o texto do artigo.</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button type="button" onClick={onCancel} className="px-3 py-1.5 bg-white/5 hover:bg-white/10 text-gray-300 rounded-xl text-xs font-semibold transition">
            Cancelar
          </button>
          <button 
            type="submit" 
            disabled={saving}
            className="px-4 py-1.5 bg-amber-500 hover:bg-amber-600 disabled:opacity-50 text-black font-semibold rounded-xl text-xs flex items-center gap-1 transition"
          >
            {saving ? <RefreshCw className="w-3.5 h-3.5 animate-spin" /> : <Save className="w-3.5 h-3.5" />}
            <span>Salvar Artigo</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div>
          <label className="block text-xs font-semibold text-gray-400 mb-1.5">Título do Artigo</label>
          <input type="text" value={formData.metadata.title} onChange={(e) => updateMeta("title", e.target.value)} className="w-full px-4 py-2 bg-[#070A13] border border-white/10 rounded-xl text-sm focus:border-amber-500" required />
        </div>
        <div>
          <label className="block text-xs font-semibold text-gray-400 mb-1.5">Slug da URL (Único. Ex: melhores-trilhas-serra-sao-jose)</label>
          <input type="text" value={formData.slug} onChange={(e) => setFormData({ ...formData, slug: e.target.value.toLowerCase().replace(/[^a-z0-9-]/g, "") })} disabled={!isCreating} className="w-full px-4 py-2 bg-[#070A13] border border-white/10 rounded-xl text-sm focus:border-amber-500 disabled:opacity-50" required />
        </div>

        <div>
          <label className="block text-xs font-semibold text-gray-400 mb-1.5">Data de Publicação</label>
          <input type="date" value={formData.metadata.date} onChange={(e) => updateMeta("date", e.target.value)} className="w-full px-4 py-2 bg-[#070A13] border border-white/10 rounded-xl text-sm focus:border-amber-500" required />
        </div>
        <div>
          <label className="block text-xs font-semibold text-gray-400 mb-1.5">Tempo Estimado de Leitura</label>
          <input type="text" value={formData.metadata.readTime} onChange={(e) => updateMeta("readTime", e.target.value)} className="w-full px-4 py-2 bg-[#070A13] border border-white/10 rounded-xl text-sm focus:border-amber-500" required />
        </div>

        <div>
          <label className="block text-xs font-semibold text-gray-400 mb-1.5">Categoria do Artigo</label>
          <select value={formData.metadata.category} onChange={(e) => updateMeta("category", e.target.value)} className="w-full px-4 py-2 bg-[#070A13] border border-white/10 rounded-xl text-sm focus:border-amber-500">
            <option value="sao-joao-del-rei">São João del Rei</option>
            <option value="tiradentes">Tiradentes</option>
            <option value="serra-de-sao-jose">Serra de São José</option>
            <option value="familiar">Turismo Familiar</option>
            <option value="gastronomia">Gastronomia</option>
            <option value="ecoturismo">Ecoturismo</option>
          </select>
        </div>
        <div>
          <label className="block text-xs font-semibold text-gray-400 mb-1.5">Passeio Relacionado (Para sugerir no CTA do artigo)</label>
          <select value={formData.metadata.relatedRouteSlug} onChange={(e) => updateMeta("relatedRouteSlug", e.target.value)} className="w-full px-4 py-2 bg-[#070A13] border border-white/10 rounded-xl text-sm focus:border-amber-500">
            <option value="caca-ao-tesouro">Caça ao Tesouro</option>
            <option value="city-tour-historico">City Tour Histórico</option>
            <option value="serra-de-sao-jose">Serra de São José</option>
            <option value="turismo-religioso">Turismo Religioso</option>
            <option value="roteiro-personalizado">Roteiro Personalizado</option>
            <option value="turismo-familias">Turismo em Famílias</option>
          </select>
        </div>

        <ImageUploader 
          value={formData.metadata.image} 
          onChange={(url) => updateMeta("image", url)} 
          onImageUpload={onImageUpload} 
          uploading={uploading} 
          label="Imagem de Destaque (Arraste uma foto ou clique para fazer upload)"
        />

        <div className="md:col-span-2">
          <label className="block text-xs font-semibold text-gray-400 mb-1.5">Palavras-chave (Separadas por vírgula)</label>
          <input type="text" value={formData.metadata.keywords} onChange={(e) => updateMeta("keywords", e.target.value)} className="w-full px-4 py-2 bg-[#070A13] border border-white/10 rounded-xl text-sm focus:border-amber-500" placeholder="turismo, minas gerais, trilha" />
        </div>

        <div className="md:col-span-2">
          <label className="block text-xs font-semibold text-gray-400 mb-1.5">Resumo Curto (SEO / Cards)</label>
          <textarea value={formData.metadata.excerpt} onChange={(e) => updateMeta("excerpt", e.target.value)} rows={2} className="w-full px-4 py-2 bg-[#070A13] border border-white/10 rounded-xl text-sm focus:border-amber-500" required />
        </div>

        <div className="md:col-span-2 border-t border-white/5 pt-4">
          <div className="flex justify-between items-center mb-2">
            <label className="block text-xs font-semibold text-gray-400">Texto Completo do Artigo (Markdown)</label>
            <span className="text-[10px] text-gray-500">Dica: Use `### Título` para cabeçalhos e `**texto**` para negrito.</span>
          </div>
          <textarea 
            value={formData.body} 
            onChange={(e) => setFormData({ ...formData, body: e.target.value })} 
            rows={15} 
            className="w-full px-4 py-3 bg-[#070A13] border border-white/10 rounded-xl text-sm font-mono focus:border-amber-500 focus:outline-none" 
            placeholder="Escreva seu post aqui em formato Markdown..."
            required 
          />
        </div>
      </div>
    </form>
  );
}

// TAB 4: LOCAL GUIDES TAB
function GuidesTab({ 
  guides, editingItem, isCreating, onEdit, onCreate, onCancel, onSave, onDelete, onImageUpload, saving, uploading 
}: {
  guides: any[]; editingItem: any; isCreating: boolean; onEdit: (item: any) => void; onCreate: () => void;
  onCancel: () => void; onSave: (slug: string, data: any) => void; onDelete: (slug: string) => void;
  onImageUpload: (e: any, cb: (u: string) => void) => void; saving: boolean; uploading: boolean;
}) {
  const [formData, setFormData] = useState<any>(editingItem);

  useEffect(() => {
    setFormData(editingItem);
  }, [editingItem]);

  if (!editingItem || !formData) {
    return (
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg font-bold">Guias Regionais (SEO Local)</h2>
            <p className="text-xs text-gray-400">Crie páginas focadas em cidades parceiras (ex: Tiradentes, Prados, Bichinho).</p>
          </div>
          <button 
            onClick={onCreate}
            className="px-4 py-2 bg-amber-500 hover:bg-amber-600 text-black font-semibold rounded-xl text-xs flex items-center gap-1 transition"
          >
            <Plus className="w-4 h-4" />
            <span>Criar Guia Local</span>
          </button>
        </div>

        <div className="bg-[#0B0F19] border border-white/5 rounded-2xl overflow-hidden shadow-xl">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-white/5 bg-white/2 text-xs font-semibold text-gray-400">
                <th className="p-4">Guia Local</th>
                <th className="p-4">Data</th>
                <th className="p-4">Leitura</th>
                <th className="p-4 text-right">Ações</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5 text-sm">
              {guides.map((item: any) => (
                <tr key={item.slug} className="hover:bg-white/2 transition">
                  <td className="p-4 flex items-center gap-3">
                    <img src={item.metadata.image || "/images/placeholder.jpg"} alt="" className="w-10 h-10 rounded-lg object-cover" />
                    <div>
                      <span className="font-semibold block">{item.metadata.title}</span>
                      <span className="text-xs text-gray-500">/guias/{item.slug}</span>
                    </div>
                  </td>
                  <td className="p-4">{item.metadata.date}</td>
                  <td className="p-4">{item.metadata.readTime}</td>
                  <td className="p-4 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <button onClick={() => onEdit(item)} className="p-1.5 hover:bg-white/5 rounded-lg text-gray-400 hover:text-white transition">
                        <Edit2 className="w-4 h-4" />
                      </button>
                      <button onClick={() => onDelete(item.slug)} className="p-1.5 hover:bg-red-500/10 rounded-lg text-gray-400 hover:text-red-400 transition">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    );
  }

  // Edit Mode
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(isCreating ? formData.slug : editingItem.slug, formData);
  };

  const updateMeta = (key: string, val: any) => {
    setFormData((prev: any) => ({
      ...prev,
      metadata: { ...prev.metadata, [key]: val }
    }));
  };

  return (
    <form onSubmit={handleSubmit} className="bg-[#0B0F19] border border-white/5 rounded-2xl p-6 shadow-xl space-y-6">
      <div className="flex items-center justify-between border-b border-white/5 pb-4">
        <div className="flex items-center gap-3">
          <button type="button" onClick={onCancel} className="p-1.5 bg-white/5 rounded-lg hover:bg-white/10 text-gray-400 hover:text-white transition">
            <ArrowLeft className="w-4 h-4" />
          </button>
          <div>
            <h2 className="text-lg font-bold">{isCreating ? "Novo Guia Local" : `Editar Guia Local`}</h2>
            <p className="text-xs text-gray-400">Preencha as informações do guia de SEO.</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button type="button" onClick={onCancel} className="px-3 py-1.5 bg-white/5 hover:bg-white/10 text-gray-300 rounded-xl text-xs font-semibold transition">
            Cancelar
          </button>
          <button 
            type="submit" 
            disabled={saving}
            className="px-4 py-1.5 bg-amber-500 hover:bg-amber-600 disabled:opacity-50 text-black font-semibold rounded-xl text-xs flex items-center gap-1 transition"
          >
            {saving ? <RefreshCw className="w-3.5 h-3.5 animate-spin" /> : <Save className="w-3.5 h-3.5" />}
            <span>Salvar Guia</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div>
          <label className="block text-xs font-semibold text-gray-400 mb-1.5">Título do Guia Regional</label>
          <input type="text" value={formData.metadata.title} onChange={(e) => updateMeta("title", e.target.value)} className="w-full px-4 py-2 bg-[#070A13] border border-white/10 rounded-xl text-sm focus:border-amber-500" required />
        </div>
        <div>
          <label className="block text-xs font-semibold text-gray-400 mb-1.5">Slug da URL (Único. Ex: o-que-fazer-em-tiradentes)</label>
          <input type="text" value={formData.slug} onChange={(e) => setFormData({ ...formData, slug: e.target.value.toLowerCase().replace(/[^a-z0-9-]/g, "") })} disabled={!isCreating} className="w-full px-4 py-2 bg-[#070A13] border border-white/10 rounded-xl text-sm focus:border-amber-500 disabled:opacity-50" required />
        </div>

        <div>
          <label className="block text-xs font-semibold text-gray-400 mb-1.5">Data de Publicação</label>
          <input type="date" value={formData.metadata.date} onChange={(e) => updateMeta("date", e.target.value)} className="w-full px-4 py-2 bg-[#070A13] border border-white/10 rounded-xl text-sm focus:border-amber-500" required />
        </div>
        <div>
          <label className="block text-xs font-semibold text-gray-400 mb-1.5">Tempo Estimado de Leitura</label>
          <input type="text" value={formData.metadata.readTime} onChange={(e) => updateMeta("readTime", e.target.value)} className="w-full px-4 py-2 bg-[#070A13] border border-white/10 rounded-xl text-sm focus:border-amber-500" required />
        </div>

        <div>
          <label className="block text-xs font-semibold text-gray-400 mb-1.5">Passeio Recomendado no Rodapé</label>
          <select value={formData.metadata.relatedRouteSlug} onChange={(e) => updateMeta("relatedRouteSlug", e.target.value)} className="w-full px-4 py-2 bg-[#070A13] border border-white/10 rounded-xl text-sm focus:border-amber-500">
            <option value="caca-ao-tesouro">Caça ao Tesouro</option>
            <option value="city-tour-historico">City Tour Histórico</option>
            <option value="serra-de-sao-jose">Serra de São José</option>
            <option value="turismo-religioso">Turismo Religioso</option>
            <option value="roteiro-personalizado">Roteiro Personalizado</option>
            <option value="turismo-familias">Turismo em Famílias</option>
          </select>
        </div>
        <div>
          <label className="block text-xs font-semibold text-gray-400 mb-1.5">Categoria</label>
          <input type="text" value={formData.metadata.category} disabled className="w-full px-4 py-2 bg-[#070A13] border border-white/10 rounded-xl text-sm opacity-50 cursor-not-allowed" />
        </div>

        <ImageUploader 
          value={formData.metadata.image} 
          onChange={(url) => updateMeta("image", url)} 
          onImageUpload={onImageUpload} 
          uploading={uploading} 
          label="Imagem Principal (Arraste uma foto ou clique para fazer upload)"
        />

        <div className="md:col-span-2">
          <label className="block text-xs font-semibold text-gray-400 mb-1.5">Palavras-chave (Separadas por vírgula)</label>
          <input type="text" value={formData.metadata.keywords} onChange={(e) => updateMeta("keywords", e.target.value)} className="w-full px-4 py-2 bg-[#070A13] border border-white/10 rounded-xl text-sm focus:border-amber-500" placeholder="turismo, tiradentes, roteiro" />
        </div>

        <div className="md:col-span-2">
          <label className="block text-xs font-semibold text-gray-400 mb-1.5">Resumo Curto (SEO / Cards)</label>
          <textarea value={formData.metadata.excerpt} onChange={(e) => updateMeta("excerpt", e.target.value)} rows={2} className="w-full px-4 py-2 bg-[#070A13] border border-white/10 rounded-xl text-sm focus:border-amber-500" required />
        </div>

        <div className="md:col-span-2 border-t border-white/5 pt-4">
          <label className="block text-xs font-semibold text-gray-400 mb-2">Conteúdo do Guia (Markdown)</label>
          <textarea 
            value={formData.body} 
            onChange={(e) => setFormData({ ...formData, body: e.target.value })} 
            rows={15} 
            className="w-full px-4 py-3 bg-[#070A13] border border-white/10 rounded-xl text-sm font-mono focus:border-amber-500 focus:outline-none" 
            placeholder="Escreva seu guia local em formato Markdown..."
            required 
          />
        </div>
      </div>
    </form>
  );
}

// TAB 5: TESTIMONIALS TAB (CRUD in flat array)
function TestimonialsTab({ testimonials, onSave, saving }: { testimonials: any[]; onSave: (data: any[]) => void; saving: boolean }) {
  const [list, setList] = useState(testimonials);
  const [editingIdx, setEditingIdx] = useState<number | null>(null);
  
  // Single Testimonial Form State
  const [form, setForm] = useState<any>({ name: "", type: "familia", rating: 5, comment: "", date: "", avatarLetter: "" });
  const [isNew, setIsNew] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(list);
  };

  const handleSaveForm = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Auto letter
    const letter = form.name ? form.name.charAt(0).toUpperCase() : "V";
    const cleaned = { ...form, avatarLetter: letter };

    const newList = [...list];
    if (isNew) {
      newList.push(cleaned);
    } else if (editingIdx !== null) {
      newList[editingIdx] = cleaned;
    }

    setList(newList);
    setEditingIdx(null);
    setIsNew(false);
  };

  const startEdit = (idx: number) => {
    setForm(list[idx]);
    setEditingIdx(idx);
    setIsNew(false);
  };

  const startNew = () => {
    setForm({ name: "", type: "familia", rating: 5, comment: "", date: "", avatarLetter: "" });
    setEditingIdx(null);
    setIsNew(true);
  };

  const removeTestimonial = (idx: number) => {
    if (!confirm("Excluir este depoimento?")) return;
    const newList = list.filter((_, i) => i !== idx);
    setList(newList);
  };

  return (
    <div className="bg-[#0B0F19] border border-white/5 rounded-2xl p-6 shadow-xl space-y-6">
      <div className="flex items-center justify-between border-b border-white/5 pb-4">
        <div>
          <h2 className="text-lg font-bold">Avaliações e Depoimentos</h2>
          <p className="text-xs text-gray-400">Banco de depoimentos de clientes exibidos no carrossel de Prova Social.</p>
        </div>
        {!editingIdx && !isNew && (
          <div className="flex gap-2">
            <button 
              type="button"
              onClick={startNew}
              className="px-3 py-2 bg-white/5 hover:bg-white/10 text-white rounded-xl text-xs font-semibold flex items-center gap-1 border border-white/10"
            >
              <Plus className="w-3.5 h-3.5" />
              Novo Depoimento
            </button>
            <button 
              onClick={handleSubmit} 
              disabled={saving}
              className="px-4 py-2 bg-amber-500 hover:bg-amber-600 disabled:opacity-50 text-black font-semibold rounded-xl text-xs flex items-center gap-1.5 transition"
            >
              {saving ? <RefreshCw className="w-3.5 h-3.5 animate-spin" /> : <Save className="w-3.5 h-3.5" />}
              <span>Salvar Banco</span>
            </button>
          </div>
        )}
      </div>

      {/* SUB-FORM: Create or Edit Single Testimonial */}
      {(isNew || editingIdx !== null) ? (
        <form onSubmit={handleSaveForm} className="bg-[#070A13] border border-white/5 p-5 rounded-xl space-y-4">
          <h3 className="text-sm font-bold text-amber-500">{isNew ? "Adicionar Depoimento" : "Editar Depoimento"}</h3>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-semibold text-gray-400 mb-1">Nome do Cliente</label>
              <input type="text" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="w-full px-3 py-1.5 bg-[#0B0F19] border border-white/10 rounded-lg text-sm" required />
            </div>
            <div>
              <label className="block text-xs font-semibold text-gray-400 mb-1">Tipo de Roteiro</label>
              <select value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value })} className="w-full px-3 py-1.5 bg-[#0B0F19] border border-white/10 rounded-lg text-sm">
                <option value="familia">Família / Crianças</option>
                <option value="casal">Casal / Romântico</option>
                <option value="cultural">Cultural / Histórico</option>
                <option value="grupo">Grupo / Amigos</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-gray-400 mb-1">Nota (1 a 5 Estrelas)</label>
              <input type="number" min="1" max="5" value={form.rating} onChange={(e) => setForm({ ...form, rating: parseInt(e.target.value) })} className="w-full px-3 py-1.5 bg-[#0B0F19] border border-white/10 rounded-lg text-sm" required />
            </div>
            <div className="md:col-span-2">
              <label className="block text-xs font-semibold text-gray-400 mb-1">Depoimento</label>
              <textarea value={form.comment} onChange={(e) => setForm({ ...form, comment: e.target.value })} rows={3} className="w-full px-3 py-1.5 bg-[#0B0F19] border border-white/10 rounded-lg text-sm" required />
            </div>
            <div>
              <label className="block text-xs font-semibold text-gray-400 mb-1">Período / Data da Viagem</label>
              <input type="text" value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} className="w-full px-3 py-1.5 bg-[#0B0F19] border border-white/10 rounded-lg text-sm" placeholder="Ex: Janeiro de 2026" required />
            </div>
          </div>

          <div className="flex gap-2 justify-end">
            <button type="button" onClick={() => { setEditingIdx(null); setIsNew(false); }} className="px-3 py-1.5 bg-white/5 hover:bg-white/10 text-xs rounded-lg">
              Cancelar
            </button>
            <button type="submit" className="px-3 py-1.5 bg-amber-500 text-black font-semibold text-xs rounded-lg hover:bg-amber-600">
              Aplicar Alteração
            </button>
          </div>
        </form>
      ) : (
        /* LIST VIEW */
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {list.map((item: any, idx: number) => (
            <div key={idx} className="bg-[#070A13] border border-white/5 p-4 rounded-xl flex flex-col justify-between relative group hover:border-white/10 transition">
              <div className="space-y-2">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-500 flex items-center justify-center font-bold text-sm">
                    {item.avatarLetter || "V"}
                  </div>
                  <div>
                    <h4 className="font-semibold text-sm">{item.name}</h4>
                    <span className="text-[10px] text-gray-500 block">{item.date} • Roteiro {item.type}</span>
                  </div>
                </div>
                <div className="flex gap-0.5 text-amber-500 text-xs">
                  {"★".repeat(item.rating)}{"☆".repeat(5 - item.rating)}
                </div>
                <p className="text-xs text-gray-300 italic">"{item.comment}"</p>
              </div>

              <div className="flex justify-end gap-1.5 mt-4 opacity-50 group-hover:opacity-100 transition-opacity">
                <button type="button" onClick={() => startEdit(idx)} className="p-1 text-gray-400 hover:text-white rounded hover:bg-white/5">
                  <Edit2 className="w-3.5 h-3.5" />
                </button>
                <button type="button" onClick={() => removeTestimonial(idx)} className="p-1 text-gray-400 hover:text-red-400 rounded hover:bg-red-500/5">
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// TAB 6: FAQS TAB
function FaqsTab({ faqs, onSave, saving }: { faqs: any[]; onSave: (data: any[]) => void; saving: boolean }) {
  const [list, setList] = useState(faqs);
  const [editingIdx, setEditingIdx] = useState<number | null>(null);
  
  const [form, setForm] = useState<any>({ id: "", category: "geral", question: "", answer: "" });
  const [isNew, setIsNew] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(list);
  };

  const handleSaveForm = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Auto ID if new
    const cleanId = form.id ? form.id : `faq_${Date.now()}`;
    const cleaned = { ...form, id: cleanId };

    const newList = [...list];
    if (isNew) {
      newList.push(cleaned);
    } else if (editingIdx !== null) {
      newList[editingIdx] = cleaned;
    }

    setList(newList);
    setEditingIdx(null);
    setIsNew(false);
  };

  const startEdit = (idx: number) => {
    setForm(list[idx]);
    setEditingIdx(idx);
    setIsNew(false);
  };

  const startNew = () => {
    setForm({ id: "", category: "geral", question: "", answer: "" });
    setEditingIdx(null);
    setIsNew(true);
  };

  const removeFaq = (idx: number) => {
    if (!confirm("Excluir esta pergunta frequente?")) return;
    const newList = list.filter((_, i) => i !== idx);
    setList(newList);
  };

  return (
    <div className="bg-[#0B0F19] border border-white/5 rounded-2xl p-6 shadow-xl space-y-6">
      <div className="flex items-center justify-between border-b border-white/5 pb-4">
        <div>
          <h2 className="text-lg font-bold">Banco de Perguntas Frequentes (FAQs)</h2>
          <p className="text-xs text-gray-400">Gerencie a central de perguntas exibida em todo o site.</p>
        </div>
        {!editingIdx && !isNew && (
          <div className="flex gap-2">
            <button 
              type="button"
              onClick={startNew}
              className="px-3 py-2 bg-white/5 hover:bg-white/10 text-white rounded-xl text-xs font-semibold flex items-center gap-1 border border-white/10"
            >
              <Plus className="w-3.5 h-3.5" />
              Nova FAQ
            </button>
            <button 
              onClick={handleSubmit} 
              disabled={saving}
              className="px-4 py-2 bg-amber-500 hover:bg-amber-600 disabled:opacity-50 text-black font-semibold rounded-xl text-xs flex items-center gap-1.5 transition"
            >
              {saving ? <RefreshCw className="w-3.5 h-3.5 animate-spin" /> : <Save className="w-3.5 h-3.5" />}
              <span>Salvar FAQs</span>
            </button>
          </div>
        )}
      </div>

      {/* SUB-FORM: Create or Edit Single FAQ */}
      {(isNew || editingIdx !== null) ? (
        <form onSubmit={handleSaveForm} className="bg-[#070A13] border border-white/5 p-5 rounded-xl space-y-4">
          <h3 className="text-sm font-bold text-amber-500">{isNew ? "Adicionar Pergunta" : "Editar Pergunta"}</h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-gray-400 mb-1">Identificador (ID Único)</label>
              <input type="text" value={form.id} onChange={(e) => setForm({ ...form, id: e.target.value.toLowerCase().replace(/[^a-z0-9_]/g, "") })} className="w-full px-3 py-1.5 bg-[#0B0F19] border border-white/10 rounded-lg text-sm" placeholder="Ex: faq_maria_fumaca" required />
            </div>
            <div>
              <label className="block text-xs font-semibold text-gray-400 mb-1">Categoria</label>
              <select value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} className="w-full px-3 py-1.5 bg-[#0B0F19] border border-white/10 rounded-lg text-sm">
                <option value="geral">Geral</option>
                <option value="caca-ao-tesouro">Caça ao Tesouro</option>
                <option value="serra">Serra de São José</option>
                <option value="maria-fumaca">Maria Fumaça / Trem</option>
              </select>
            </div>
            <div className="md:col-span-2">
              <label className="block text-xs font-semibold text-gray-400 mb-1">Pergunta</label>
              <input type="text" value={form.question} onChange={(e) => setForm({ ...form, question: e.target.value })} className="w-full px-3 py-1.5 bg-[#0B0F19] border border-white/10 rounded-lg text-sm" required />
            </div>
            <div className="md:col-span-2">
              <label className="block text-xs font-semibold text-gray-400 mb-1">Resposta Detalhada</label>
              <textarea value={form.answer} onChange={(e) => setForm({ ...form, answer: e.target.value })} rows={4} className="w-full px-3 py-1.5 bg-[#0B0F19] border border-white/10 rounded-lg text-sm" required />
            </div>
          </div>

          <div className="flex gap-2 justify-end">
            <button type="button" onClick={() => { setEditingIdx(null); setIsNew(false); }} className="px-3 py-1.5 bg-white/5 hover:bg-white/10 text-xs rounded-lg">
              Cancelar
            </button>
            <button type="submit" className="px-3 py-1.5 bg-amber-500 text-black font-semibold text-xs rounded-lg hover:bg-amber-600">
              Aplicar
            </button>
          </div>
        </form>
      ) : (
        /* FAQ LIST */
        <div className="space-y-3">
          {list.map((item: any, idx: number) => (
            <div key={item.id} className="bg-[#070A13] border border-white/5 p-4 rounded-xl flex items-start justify-between gap-4 group hover:border-white/10 transition">
              <div className="space-y-1.5">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="text-[10px] uppercase font-bold text-amber-500 bg-amber-500/5 px-2 py-0.5 rounded border border-amber-500/10">{item.category}</span>
                  <span className="text-[10px] text-gray-500">ID: {item.id}</span>
                </div>
                <h4 className="font-semibold text-sm text-white">{item.question}</h4>
                <p className="text-xs text-gray-400">{item.answer}</p>
              </div>

              <div className="flex gap-1.5 opacity-50 group-hover:opacity-100 transition-opacity">
                <button type="button" onClick={() => startEdit(idx)} className="p-1 text-gray-400 hover:text-white rounded hover:bg-white/5">
                  <Edit2 className="w-3.5 h-3.5" />
                </button>
                <button type="button" onClick={() => removeFaq(idx)} className="p-1 text-gray-400 hover:text-red-400 rounded hover:bg-red-500/5">
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
