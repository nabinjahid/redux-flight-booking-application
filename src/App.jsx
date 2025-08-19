import "./App.css";
import BookingForm from "./components/BookingForm";
import BookingTable from "./components/BookingTable";
import Header from "./components/Header";
import {Provider} from "react-redux";
import store from "./redux/store";

function App() {
  return (
    <>
      <Provider store={store}>
        <Header></Header>
        <section>
          <BookingForm />
          <BookingTable />
        </section>
      </Provider>
    </>
  );
}

export default App;
