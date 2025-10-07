import {ArrowRightOutlined} from '@ant-design/icons'
import { Col, Row, Button } from 'antd';
import ss from './imgs/2.jpg'

export default function Essentials() {
  return (
     <Row className='cn3'>
      <Col span={12}>
      <div>
        <div className='line2'> </div> <p className='p2'>HIKING ESSENTIALS</p>
        <h2>Picking the right Hiking Gear</h2>
        <p>The nice thing about beginning hiking is that you don’t really need any special gear, you can probably get away with things you already have.
Let’s start with clothing. A typical mistake hiking beginners make is wearing jeans and regular clothes, which will get heavy and chafe wif they get sweaty or wet.</p>

<Button style={{color: 'rgb(243, 243, 136)'}} type="link">read more</Button>
<ArrowRightOutlined  style={{color: 'rgb(243, 243, 136)'}}/>
      </div>

      </Col>
      <Col span={12}>
      <img src={ss} alt="ss" />
      </Col>
    </Row>
    
  )
}
