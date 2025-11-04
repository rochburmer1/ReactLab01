export const AppReducer = (state, action) => {
  switch (action.type) {
    case "ADD_USER":
      // action.payload będzie nowym obiektem użytkownika
      // Musimy mu nadać nowe ID (np. na podstawie daty lub +1 do ostatniego)
      const newId = state.items.length > 0 ? Math.max(...state.items.map(item => item.id)) + 1 : 1;
      const newUser = { ...action.payload, id: newId };
      
      return {
        ...state, // Kopiujemy stary stan
        items: [...state.items, newUser], // Dodajemy nowego usera do tablicy
      };

    case "EDIT_USER":
      // action.payload będzie zaktualizowanym obiektem użytkownika
      return {
        ...state,
        items: state.items.map((item) =>
          item.id === action.payload.id ? action.payload : item
        ),
      };

    case "DELETE_USER":
      // action.payload będzie 'id' użytkownika do usunięcia
      return {
        ...state,
        items: state.items.filter((item) => item.id !== action.payload),
      };

    default:
      return state;
  }
};