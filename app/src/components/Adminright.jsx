import React from 'react'
import CardAnalytics from './CardAnalytics'
import BigChart from './BigChart.jsx'

function Adminright() {
  return (
    <div className=''>
        <div className='flex gap-x-3 flex-wrap gap-y-3'>
            <CardAnalytics visiters="Website visitors" numberss="264K" greaterorless="less" greaterorlessNumbers='10' views="2.5" datee='Today'/>
            <CardAnalytics visiters="NFT Holders" numberss="264K" greaterorless="greater" greaterorlessNumbers='10' views="2.5" datee='Today'/>
            <CardAnalytics visiters="Website visitors" numberss="264K" greaterorless="less" greaterorlessNumbers='10' views="2.5" datee='Today'/>
            <CardAnalytics visiters="Website visitors" numberss="264K" greaterorless="less" greaterorlessNumbers='10' views="2.5" datee='Today'/>

        </div>
        <BigChart visiters="Website visitors" numberss="My Activity"/>

    </div>
  )
}

export default Adminright