import React from 'react'
import {
  CCard,
  CCardBody,
  CCardHeader,
  CBadge,
  CTable,
  CTableHead,
  CTableRow,
  CTableHeaderCell,
  CTableBody,
  CTableDataCell,
} from '@coreui/react'

const dados = [
  {
    nome: 'BANCO CENTRAL DO BRASIL',
    cn: 'MES01',
    serial: '1-0000000055500700BFFA5F7C02B1C8958',
    ambiente: 'Produção',
    emissao: '2025-09-01',
    expiracao: '2026-09-01',
  },
  {
    nome: 'BANCO CENTRAL DO BRASIL',
    cn: 'SPB01',
    serial: '1-0000000000612BAB4BB902FAA4F9BB5D52',
    ambiente: 'Produção',
    emissao: '2025-09-01',
    expiracao: '2026-09-01',
  },
  {
    nome: 'CÂMARA INTERBANCÁRIA DE PAGAMENTOS - CIP SCG',
    cn: 'SPB02',
    serial: '4-0000000000000000006135964FA0C0233F',
    ambiente: 'Produção',
    emissao: '2019-03-28',
    expiracao: '2020-03-27',
  },
  {
    nome: 'BANCO WOORI BANK DO BRASIL SA',
    cn: '1535706D',
    serial: '7-0000000000000000001DE25050959D466',
    ambiente: 'Produção',
    emissao: '2025-05-12',
    expiracao: '2026-05-12',
  },
]

const diasParaExpirar = (expiracao) => {
  const hoje = new Date()
  const exp = new Date(expiracao)
  const diffMs = exp - hoje
  return Math.ceil(diffMs / (1000 * 60 * 60 * 24))
}

const statusCert = (expiracao) => {
  const d = diasParaExpirar(expiracao)
  if (d < 0) return { texto: 'EXPIRADO', cor: 'danger' }
  if (d <= 30) return { texto: 'Próximo de vencer', cor: 'warning' }
  return { texto: 'OK', cor: 'success' }
}

const RsfnCertificados = () => {
  return (
    <CCard>
      <CCardHeader>Certificados RSFN / SPB</CCardHeader>
      <CCardBody>
        <CTable hover responsive>
          <CTableHead color="dark">
            <CTableRow>
              <CTableHeaderCell>Nome</CTableHeaderCell>
              <CTableHeaderCell>CN</CTableHeaderCell>
              <CTableHeaderCell>Ambiente</CTableHeaderCell>
              <CTableHeaderCell>Emissão</CTableHeaderCell>
              <CTableHeaderCell>Expiração</CTableHeaderCell>
              <CTableHeaderCell>Dias p/ expirar</CTableHeaderCell>
              <CTableHeaderCell>Status</CTableHeaderCell>
            </CTableRow>
          </CTableHead>
          <CTableBody>
            {dados.map((c, i) => {
              const info = statusCert(c.expiracao)
              const dias = diasParaExpirar(c.expiracao)
              return (
                <CTableRow key={i}>
                  <CTableDataCell>{c.nome}</CTableDataCell>
                  <CTableDataCell>{c.cn}</CTableDataCell>
                  <CTableDataCell>{c.ambiente}</CTableDataCell>
                  <CTableDataCell>
                    {new Date(c.emissao).toLocaleDateString('pt-BR')}
                  </CTableDataCell>
                  <CTableDataCell>
                    {new Date(c.expiracao).toLocaleDateString('pt-BR')}
                  </CTableDataCell>
                  <CTableDataCell>{dias}</CTableDataCell>
                  <CTableDataCell>
                    <CBadge color={info.cor}>{info.texto}</CBadge>
                  </CTableDataCell>
                </CTableRow>
              )
            })}
          </CTableBody>
        </CTable>
      </CCardBody>
    </CCard>
  )
}

export default RsfnCertificados
