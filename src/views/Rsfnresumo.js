import React from 'react'
import { CRow, CCol, CWidgetStatsA, CCard, CCardHeader, CCardBody } from '@coreui/react'

const RsfnResumo = () => {
  // por enquanto valores fixos; depois ligamos no Excel/API
  const total = 7
  const ativos = 6
  const expirados = 1
  const proximos = 0

  return (
    <>
      <CRow className="mb-4">
        <CCol sm={3}>
          <CWidgetStatsA color="primary" value={total} title="Total de certificados" />
        </CCol>
        <CCol sm={3}>
          <CWidgetStatsA color="success" value={ativos} title="Ativos (OK)" />
        </CCol>
        <CCol sm={3}>
          <CWidgetStatsA color="warning" value={proximos} title="Próximos de vencer (≤ 30d)" />
        </CCol>
        <CCol sm={3}>
          <CWidgetStatsA color="danger" value={expirados} title="Expirados" />
        </CCol>
      </CRow>

      <CCard>
        <CCardHeader>Resumo RSFN / SPB</CCardHeader>
        <CCardBody>
          Portal interno para controle de certificados RSFN, SPB, MES e outros certificados críticos do banco.
        </CCardBody>
      </CCard>
    </>
  )
}

export default RsfnResumo
