import { CalendarDays, Check, ChevronRight, PawPrint } from 'lucide-react'

export const clientes = [
  { id: 'luna', pet: 'Luna', tutor: 'Camila Martins', perfil: 'Cachorra · SRD caramelo', servico: 'Banho & tosa', equipe: 'Bia Santos', preco: 75, inclui: 'Banho, hidratação e corte das unhas.' },
  { id: 'nino', pet: 'Nino', tutor: 'Rafael Lima', perfil: 'Gato · pelo curto', servico: 'Consulta veterinária', equipe: 'Dr. Caio Lemos', preco: 160, inclui: 'Consulta de rotina e revisão da carteira de vacinação.' },
]
export type Cliente = typeof clientes[number]
export type Horario = { petName: string; tutor: string; service: string; professional: string; date: string; time: string; proposta?: string }
export type Aba = 'Clientes' | 'Propostas' | 'Agenda'
const abas: Aba[] = ['Clientes', 'Propostas', 'Agenda']

type Props = {
  aba: Aba; escolherAba: (aba: Aba) => void
  cliente: Cliente; selecionar: (cliente: Cliente) => void
  aprovadas: string[]; aprovar: (id: string) => void
  marcar: (cliente: Cliente) => void; horarios: Horario[]
}
export default function Atendimento({ aba, escolherAba, cliente, selecionar, aprovadas, aprovar, marcar, horarios }: Props) {
  const aprovada = aprovadas.includes(cliente.id)
  const marcado = horarios.some(item => item.proposta === cliente.id)
  return <div className="profile-content reception" id="atendimento">
    <span className="eyebrow"><PawPrint size={15} /> Atendimento da loja</span>
    <h2>Clientes, propostas <i>e agenda.</i></h2>
    <p>Da ficha do tutor ao próximo horário do pet.</p>
    <div className="desk">
      <div className="desk-nav" role="group" aria-label="Consultar o atendimento">
        {abas.map(item => <button key={item} aria-pressed={item === aba} onClick={() => escolherAba(item)}>{item}</button>)}
      </div>
      {aba === 'Clientes' && <ul className="desk-list">{clientes.map(item =>
        <li key={item.id}><div><strong>{item.tutor}</strong><small>{item.pet} · {item.perfil}</small></div>
          <button className="desk-link" aria-label={'Ver proposta de ' + item.pet} onClick={() => { selecionar(item); escolherAba('Propostas') }}>Ver proposta <ChevronRight size={15}/></button></li>)}</ul>}
      {aba === 'Propostas' && <div className="proposal-sheet">
        <label>Proposta de <select value={cliente.id} onChange={event => selecionar(clientes.find(c => c.id === event.target.value)!)}>{clientes.map(c => <option key={c.id} value={c.id}>{c.pet} · {c.tutor}</option>)}</select></label>
        <div className="offer-line"><h3>{cliente.servico}</h3><strong>{cliente.preco.toLocaleString('pt-BR', {style:'currency', currency:'BRL'})}</strong></div>
        <p>{cliente.inclui}</p><div className="desk-actions"><small role="status">{marcado ? 'Horário marcado' : aprovada ? 'Proposta aprovada' : 'Aguardando aprovação'}</small>
          {marcado ? <button className="desk-link" onClick={() => escolherAba('Agenda')}>Ver agenda <ChevronRight size={15}/></button> :
            aprovada ? <button className="button button-teal" onClick={() => marcar(cliente)}>Escolher horário</button> :
            <button className="button button-teal" onClick={() => aprovar(cliente.id)}>Aprovar proposta <Check size={15}/></button>}</div>
      </div>}
      {aba === 'Agenda' && <ul className="desk-list desk-calendar">{horarios.map(item =>
        <li key={[item.professional,item.date,item.time].join('|')}><span className="slot-time"><CalendarDays size={15}/>{item.time}</span>
          <div><strong>{item.petName} · {item.service}</strong><small>{item.tutor} · {item.professional}</small><small>{item.date}</small></div></li>)}</ul>}
    </div>
  </div>
}
