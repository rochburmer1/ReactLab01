// Ta funkcja pomocnicza zajmuje się logiką sortowania
// state.displayData to tablica, którą będziemy sortować
// key to 'user', 'post' lub 'comments'
// order to 'asc' lub 'desc'
function sortData(state, key, order) {
  // Tworzymy NOWĄ tablicę (kluczowe dla Reacta)
  const sortedData = [...state.displayData]; 

  sortedData.sort((a, b) => {
    let valA, valB;

    // Wybieramy wartości do porównania na podstawie klucza (key)
    switch (key) {
      case 'user':
        valA = a.user.name;
        valB = b.user.name;
        // localeCompare służy do sortowania stringów (alfabetycznie)
        return order === 'asc' ? valA.localeCompare(valB) : valB.localeCompare(valA);
      case 'post':
        valA = a.post.title;
        valB = b.post.title;
        return order === 'asc' ? valA.localeCompare(valB) : valB.localeCompare(valA);
      case 'comments':
        valA = a.comments.length;
        valB = b.comments.length;
        // Zwykłe odejmowanie służy do sortowania liczb
        return order === 'asc' ? valA - valB : valB - valA;
      default:
        return 0;
    }
  });

  return sortedData;
}

// Główna funkcja redukująca
export function TableDataReducer(state, action) {
  switch (action.type) {
    // Akcja do załadowania danych po ich pobraniu
    case 'SET_DATA':
      return {
        ...state,
        originalData: action.payload, // Zapisujemy kopię "naturalną" (wskazówka z zadania)
        displayData: action.payload,  // Dane do wyświetlenia to na razie to samo
      };

    // Akcja sortowania rosnącego
    case 'SORT_ASC':
      // action.payload to będzie 'user', 'post' lub 'comments'
      const ascData = sortData(state, action.payload, 'asc');
      return {
        ...state,
        displayData: ascData,
      };

    // Akcja sortowania malejącego
    case 'SORT_DESC':
      // action.payload to będzie 'user', 'post' lub 'comments'
      const descData = sortData(state, action.payload, 'desc');
      return {
        ...state,
        displayData: descData,
      };

    // Akcja przywracania porządku naturalnego
    case 'RESET_SORT':
      return {
        ...state,
        displayData: state.originalData, // Przywracamy dane z naszej kopii
      };

    default:
      return state;
  }
}