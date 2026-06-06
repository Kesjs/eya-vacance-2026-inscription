"use client";

import { useState, useEffect } from "react";
import { Header } from "@/components/header";
import { Button } from "@/components/ui/button";
import { Inscription } from "@/lib/validations";

export default function AdminPage() {
  const [inscriptions, setInscriptions] = useState<Inscription[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // TODO: Fetch data from Supabase
    // const fetchData = async () => {
    //   const { data, error } = await supabase
    //     .from('inscriptions')
    //     .select('*')
    //     .order('created_at', { ascending: false });
    //   
    //   if (error) {
    //     console.error('Error fetching inscriptions:', error);
    //   } else {
    //     setInscriptions(data);
    //   }
    //   setIsLoading(false);
    // };
    // fetchData();
    
    // Mock data for now
    setInscriptions([
      {
        id: "1",
        nom: "Kouassi",
        prenoms: "Jean-Yves",
        whatsapp: "+225 07 00 00 00 00",
        categorie: "Interprétation",
        photo_url: "",
        created_at: "2026-06-06T10:00:00Z",
      },
      {
        id: "2",
        nom: "Touré",
        prenoms: "Aminata",
        whatsapp: "+225 07 01 00 00 00",
        categorie: "Chorégraphie",
        photo_url: "",
        created_at: "2026-06-06T11:30:00Z",
      },
    ]);
    setIsLoading(false);
  }, []);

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

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("fr-FR", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
    });
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1 flex items-center justify-center">
          <p className="text-muted-foreground">Chargement...</p>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 p-8">
        <div className="max-w-6xl mx-auto">
          <div className="mb-12">
            <h2 className="text-4xl font-extrabold text-foreground mb-4">
              Dashboard Admin
            </h2>
            <p className="text-lg text-muted-foreground">
              Gestion des inscriptions EYA Vacances 2026
            </p>
          </div>

          <div className="mb-12">
            <div className="bg-muted rounded-lg p-8">
              <p className="text-sm text-muted-foreground mb-2">Total des inscrits</p>
              <p className="text-6xl font-extrabold text-accent">{inscriptions.length}</p>
            </div>
          </div>

          <div className="mb-8 flex justify-end">
            <Button onClick={exportToCSV} variant="outline">
              Exporter en CSV
            </Button>
          </div>

          <div className="border border-muted rounded-lg overflow-hidden">
            <table className="w-full">
              <thead className="bg-muted">
                <tr>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">
                    Nom
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">
                    Prénoms
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">
                    Catégorie
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">
                    WhatsApp
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">
                    Date d'inscription
                  </th>
                </tr>
              </thead>
              <tbody>
                {inscriptions.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="px-6 py-12 text-center text-muted-foreground">
                      Aucune inscription pour le moment
                    </td>
                  </tr>
                ) : (
                  inscriptions.map((inscription) => (
                    <tr key={inscription.id} className="border-t border-muted">
                      <td className="px-6 py-4 text-sm text-foreground">
                        {inscription.nom}
                      </td>
                      <td className="px-6 py-4 text-sm text-foreground">
                        {inscription.prenoms}
                      </td>
                      <td className="px-6 py-4 text-sm text-foreground">
                        {inscription.categorie}
                      </td>
                      <td className="px-6 py-4 text-sm text-foreground">
                        {inscription.whatsapp}
                      </td>
                      <td className="px-6 py-4 text-sm text-muted-foreground">
                        {formatDate(inscription.created_at)}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </div>
  );
}
