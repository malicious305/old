import React, { useState, useEffect } from 'react';

function App() {
  // Stanje za listu troškova
  // Inicijalizujemo stanje sa podacima iz localStorage, ako postoje
  const [expenses, setExpenses] = useState(() => {
    const savedExpenses = localStorage.getItem('expenses');
    return savedExpenses ? JSON.parse(savedExpenses) : [];
  });

  // Stanje za novi trošak koji se unosi
  const [description, setDescription] = useState('');
  const [amount, setAmount] = useState('');

  // useEffect hook za čuvanje troškova u localStorage svaki put kada se 'expenses' stanje promeni
  useEffect(() => {
    localStorage.setItem('expenses', JSON.stringify(expenses));
  }, [expenses]); // Dependency array: izvršava se samo kada se 'expenses' promeni

  // Funkcija za dodavanje novog troška
  const addExpense = (e) => {
    e.preventDefault(); // Sprečava reload stranice prilikom submitovanja forme

    // Proveravamo da li su uneti validni podaci
    if (!description.trim() || !amount || parseFloat(amount) <= 0) {
      alert('Molimo unesite validan opis i pozitivan iznos.');
      return;
    }

    const newExpense = {
      id: Date.now(), // Jedinstveni ID za svaki trošak (koristimo timestamp)
      description: description.trim(),
      amount: parseFloat(amount), // Konvertujemo iznos u broj
      date: new Date().toLocaleDateString(), // Datum dodavanja
    };

    setExpenses((prevExpenses) => [...prevExpenses, newExpense]); // Dodajemo novi trošak
    setDescription(''); // Resetujemo polje za opis
    setAmount(''); // Resetujemo polje za iznos
  };

  // Funkcija za brisanje troška po ID-u
  const deleteExpense = (id) => {
    setExpenses((prevExpenses) => prevExpenses.filter((expense) => expense.id !== id));
  };

  // Kalkulacija ukupnog iznosa troškova
  const totalExpenses = expenses.reduce((sum, expense) => sum + expense.amount, 0);

  return (
    <div className="app-container">
      <h1>Moj Praćenje Troškova</h1>

      <div className="expense-summary">
        <h2>Ukupno potrošeno: ${totalExpenses.toFixed(2)}</h2> {/* Formatiramo na 2 decimale */}
      </div>

      <form onSubmit={addExpense} className="expense-form">
        <input
          type="text"
          placeholder="Opis troška"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          required
        />
        <input
          type="number"
          placeholder="Iznos"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          step="0.01" // Omogućava decimalne vrednosti
          required
        />
        <button type="submit">Dodaj Trošak</button>
      </form>

      <div className="expense-list">
        {expenses.length === 0 ? (
          <p>Nema unetih troškova. Počnite sa dodavanjem!</p>
        ) : (
          <ul>
            {expenses.map((expense) => (
              <li key={expense.id} className="expense-item">
                <span>
                  {expense.description} - ${expense.amount.toFixed(2)} ({expense.date})
                </span>
                <button onClick={() => deleteExpense(expense.id)}>Obriši</button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

export default App;