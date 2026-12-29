import { BrowserRouter, Routes, Route } from "react-router-dom";
import StudentParent from "./StudentParent";
import State from "./State";
import ToggleSwitch from "./ToggleSwitch";
import Todo from "./Todo/Todo";
import ShortCircuit from "./ShortCircuit";
import CompleteCounter from "./CompleteCounter";
import RegistrationForm from "./RegistrationForm";
import LoginForm from "./LoginForm";
import Index from "./UseEffect/Index";
import EffectChallenge from "./UseEffect/EffectChallenges";
import CleanUp from "./UseEffect/CleanUp";
import UseRef from "./useRef/UseRef";
import UseId from "./useId/UseId";
import PropDrilling from "./PropDrilling";
import { BioProvider } from "./Context Api/Index";
import Home from "./Context Api/Home";
import About from "./Context Api/About"
import { DarkLight,ThemeProvider} from "./Context Api/DarkLight";
function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Todo />} />
        <Route path="/drilling" element={<PropDrilling />} />
        <Route path="/useid" element={<UseId />} />
        <Route path="/ref" element={<UseRef />} />
        <Route path="/clean" element={<CleanUp />} />
        <Route path="/effectchall" element={<EffectChallenge />} />
        <Route path="/indexeffect" element={<Index />} />
        <Route path="/register" element={<RegistrationForm />} />
        <Route path="/login" element={<LoginForm />} />
        <Route path="/count" element={<CompleteCounter />} />
        <Route path="/shortcir" element={<ShortCircuit />} />
        <Route path="/props" element={<StudentParent />} />
        <Route path="/counter" element={<State />} />
        <Route path="/toggle" element={<ToggleSwitch />} />
        {/* Context API */}
        <Route
          path="/context"
          element={
            <BioProvider>
              <Home />
              <About/>
            </BioProvider>
          }
        />

        <Route
          path="/darklight"
          element={
            <ThemeProvider>
              <DarkLight/>
            </ThemeProvider>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
