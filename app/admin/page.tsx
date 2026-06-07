"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Inscription } from "@/lib/validations";
import { supabase } from "@/lib/supabase";
import { Users, FileText, Download, Edit, Trash2, Loader2 } from "lucide-react";

export default function AdminPage() {
  const router = useRouter();
  const [inscriptions, setInscriptions] = useState<Inscription[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [editingInscription, setEditingInscription] = useState<Inscription | null>(null);
  const [editFormData, setEditFormData] = useState({
    nom: "",
    prenoms: "",
    whatsapp: "",
    categorie: "",
  });
  const [selectedCategory, setSelectedCategory] = useState<string>("Tous");

  useEffect(() => {
    // Check authentication
    const isAuthenticated = localStorage.getItem("adminAuth");
    if (!isAuthenticated) {
      router.push("/admin/login");
      return;
    }

    // Fetch data from Supabase
    const fetchData = async () => {
      const { data, error } = await supabase
        .from('inscriptions')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) {
        console.error('Error fetching inscriptions:', error);
        setInscriptions([]);
      } else {
        setInscriptions(data || []);
      }
      setIsLoading(false);
    };
    fetchData();
  }, [router]);

  const exportToCSV = () => {
    const headers = ["Nom", "Prénoms", "WhatsApp", "Catégorie", "Date d'inscription"];
    const rows = inscriptions.map((insc) => [
      insc.nom,
      insc.prenoms,
      insc.whatsapp,
      insc.categorie,
      new Date(insc.created_at).toLocaleDateString("fr-FR"),
    ]);

    const csvContent = [
      headers.join(","),
      ...rows.map((row) => row.join(",")),
    ].join("\n");

    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const link = document.createElement("a");
    const url = URL.createObjectURL(blob);
    link.setAttribute("href", url);
    link.setAttribute("download", `inscriptions_eya_${new Date().toISOString().split("T")[0]}.csv`);
    link.style.visibility = "hidden";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const categories = ["Tous", "Interprétation", "Humour", "Chorégraphie", "Slam", "Battle Rap"];
  const groupedInscriptions = categories.reduce((acc, category) => {
    acc[category] = inscriptions.filter(insc => category === "Tous" ? true : insc.categorie === category);
    return acc;
  }, {} as Record<string, Inscription[]>);

  const handleEdit = (inscription: Inscription) => {
    setEditingInscription(inscription);
    setEditFormData({
      nom: inscription.nom,
      prenoms: inscription.prenoms,
      whatsapp: inscription.whatsapp,
      categorie: inscription.categorie,
    });
  };

  const handleSaveEdit = async () => {
    if (!editingInscription) return;

    try {
      const { error } = await supabase
        .from('inscriptions')
        .update({
          nom: editFormData.nom,
          prenoms: editFormData.prenoms,
          whatsapp: editFormData.whatsapp,
          categorie: editFormData.categorie,
        })
        .eq('id', editingInscription.id);

      if (error) {
        console.error('Error updating inscription:', error);
        alert('Erreur lors de la mise à jour');
        return;
      }

      // Update local state
      setInscriptions(inscriptions.map(insc =>
        insc.id === editingInscription.id
          ? { ...insc, ...editFormData }
          : insc
      ));

      setEditingInscription(null);
      setEditFormData({ nom: "", prenoms: "", whatsapp: "", categorie: "" });
    } catch (error) {
      console.error('Error updating inscription:', error);
      alert('Erreur lors de la mise à jour');
    }
  };

  const handleCancelEdit = () => {
    setEditingInscription(null);
    setEditFormData({ nom: "", prenoms: "", whatsapp: "", categorie: "" });
  };

  const handleDelete = async (id: string) => {
    if (confirm("Êtes-vous sûr de vouloir supprimer cette inscription ?")) {
      try {
        const { error } = await supabase
          .from('inscriptions')
          .delete()
          .eq('id', id);

        if (error) {
          console.error('Error deleting inscription:', error);
          alert('Erreur lors de la suppression');
          return;
        }

        setInscriptions(inscriptions.filter(insc => insc.id !== id));
      } catch (error) {
        console.error('Error deleting inscription:', error);
        alert('Erreur lors de la suppression');
      }
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("fr-FR", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
    });
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-900 via-orange-900 to-slate-900">
        <div className="text-center">
          <Loader2 className="w-16 h-16 text-accent animate-spin mx-auto mb-4" />
          <p className="text-white text-lg">Chargement...</p>
        </div>
      </div>
    );
  }

  const filteredInscriptions = selectedCategory === "Tous"
    ? inscriptions
    : inscriptions.filter(insc => insc.categorie === selectedCategory);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-orange-900 to-slate-900">
      {/* Header */}
      <div className="bg-black/30 backdrop-blur-lg border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-white">EYA Admin</h1>
            <p className="text-orange-300 text-sm">Gestion des inscriptions EYA Vacances 2026</p>
          </div>
          <Button
            onClick={() => { localStorage.removeItem("adminAuth"); router.push("/admin/login"); }}
            className="bg-red-500 hover:bg-red-600 text-white"
          >
            Déconnexion
          </Button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Stats Cards */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-8">
          <div className="bg-gradient-to-br from-orange-500 to-orange-600 rounded-2xl p-6 shadow-xl">
            <div className="flex items-center gap-2 mb-2">
              <Users className="w-5 h-5 text-orange-100" />
              <p className="text-orange-100 text-sm font-medium">Total</p>
            </div>
            <p className="text-4xl font-bold text-white">{inscriptions.length}</p>
          </div>
          {categories.slice(1).map(category => (
            <div key={category} className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20 hover:bg-white/20 transition-all">
              <div className="flex items-center gap-2 mb-2">
                <FileText className="w-4 h-4 text-orange-200" />
                <p className="text-orange-200 text-sm font-medium">{category}</p>
              </div>
              <p className="text-3xl font-bold text-white">{groupedInscriptions[category]?.length || 0}</p>
            </div>
          ))}
        </div>

        {/* Category Tabs */}
        <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-2 mb-8 border border-white/20">
          <div className="flex flex-wrap gap-2">
            {categories.map(category => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-6 py-3 rounded-xl font-medium transition-all ${
                  selectedCategory === category
                    ? "bg-orange-500 text-white shadow-lg"
                    : "text-orange-200 hover:bg-white/10"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Action Bar */}
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-white">
            {selectedCategory === "Tous" ? "Toutes les inscriptions" : selectedCategory}
          </h2>
          <Button onClick={exportToCSV} className="bg-green-500 hover:bg-green-600 text-white flex items-center gap-2">
            <Download className="w-4 h-4" />
            Exporter en Excel
          </Button>
        </div>

        {/* Table */}
        <div className="bg-white/10 backdrop-blur-lg rounded-2xl border border-white/20 overflow-hidden shadow-xl">
          <table className="w-full">
            <thead>
              <tr className="bg-white/5">
                <th className="px-6 py-4 text-left text-sm font-semibold text-orange-200">Nom</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-orange-200">Prénoms</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-orange-200">Catégorie</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-orange-200">WhatsApp</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-orange-200">Date</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-orange-200">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredInscriptions.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-6 py-16 text-center text-orange-300">
                    <FileText className="w-16 h-16 mx-auto mb-4 opacity-50" />
                    <p className="text-lg">Aucune inscription dans cette catégorie</p>
                  </td>
                </tr>
              ) : (
                filteredInscriptions.map((inscription) => (
                  <tr key={inscription.id} className="border-t border-white/10 hover:bg-white/5 transition-colors">
                    <td className="px-6 py-4 text-sm text-white font-medium">{inscription.nom}</td>
                    <td className="px-6 py-4 text-sm text-orange-200">{inscription.prenoms}</td>
                    <td className="px-6 py-4">
                      <span className="px-3 py-1 bg-orange-500/20 text-orange-200 rounded-full text-xs font-medium">
                        {inscription.categorie}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm text-orange-200">{inscription.whatsapp}</td>
                    <td className="px-6 py-4 text-sm text-orange-300">{formatDate(inscription.created_at)}</td>
                    <td className="px-6 py-4 text-sm">
                      <div className="flex gap-2">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => handleEdit(inscription)}
                          className="bg-white/10 hover:bg-white/20 text-white border-white/20 flex items-center gap-1"
                        >
                          <Edit className="w-3 h-3" />
                          Modifier
                        </Button>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => handleDelete(inscription.id)}
                          className="bg-red-500/20 hover:bg-red-500/30 text-red-300 border-red-500/20 flex items-center gap-1"
                        >
                          <Trash2 className="w-3 h-3" />
                          Supprimer
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Edit Modal */}
      {editingInscription && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-background rounded-lg p-6 w-full max-w-md space-y-4">
            <h3 className="text-xl font-bold text-foreground">Modifier l'inscription</h3>
            <div className="space-y-2">
              <Label htmlFor="edit-nom" className="text-foreground font-semibold">Nom</Label>
              <Input
                id="edit-nom"
                value={editFormData.nom}
                onChange={(e) => setEditFormData({ ...editFormData, nom: e.target.value })}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="edit-prenoms" className="text-foreground font-semibold">Prénoms</Label>
              <Input
                id="edit-prenoms"
                value={editFormData.prenoms}
                onChange={(e) => setEditFormData({ ...editFormData, prenoms: e.target.value })}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="edit-whatsapp" className="text-foreground font-semibold">WhatsApp</Label>
              <Input
                id="edit-whatsapp"
                value={editFormData.whatsapp}
                onChange={(e) => setEditFormData({ ...editFormData, whatsapp: e.target.value })}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="edit-categorie" className="text-foreground font-semibold">Catégorie</Label>
              <select
                id="edit-categorie"
                value={editFormData.categorie}
                onChange={(e) => setEditFormData({ ...editFormData, categorie: e.target.value })}
                className="w-full px-3 py-2 border border-muted rounded-md bg-background"
              >
                {categories.map(cat => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
            </div>
            <div className="flex gap-2 pt-4">
              <Button onClick={handleSaveEdit} className="flex-1">
                Enregistrer
              </Button>
              <Button onClick={handleCancelEdit} variant="outline" className="flex-1">
                Annuler
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
