import BotaoVerde from './components/BotaoVerde/BotaoVerde';
import CabecalhoLoja from './components/CabecalhoLoja/CabecalhoLoja';
import BotaoUniversal from './components/BotaoUniversal/BotaoUniversal';
import CrachaVisitante from './components/CrachaVisitante/CrachaVisitante';
import AvisoSistema from './components/AvisoSistema/AvisoSistema';
import ContadorLikes from './components/ContadorLikes/ContadorLikes';
import Disjuntor from './components/Disjuntor/Disjuntor';
import CampoDigitacao from './components/CampoDigitacao/CampoDigitacao';
import AcessoBancario from './components/AcessoBancario/AcessoBancario';
import SenhaSecreta from './components/SenhaSecreta/SenhaSecreta';

export default function App() {
  return (
    <div style={{ padding: '20px' }}>
      <CabecalhoLoja />

      <hr />

      <BotaoVerde />

      <hr />

      <BotaoUniversal textoBotao="Login" />
      <BotaoUniversal textoBotao="Cadastrar" />

      <hr />

      <CrachaVisitante nome="João" acesso="Admin" />

      <hr />

      <AvisoSistema mensagem="Sistema em manutenção" corAlerta="orange" />

      <hr />

      <ContadorLikes />

      <hr />

      <Disjuntor />

      <hr />

      <CampoDigitacao />

      <hr />

      <AcessoBancario />

      <hr />

      <SenhaSecreta />
    </div>
  );
}