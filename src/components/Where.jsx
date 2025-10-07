import {ArrowRightOutlined} from '@ant-design/icons'
import { Col, Row, Button } from 'antd';
import dd from './imgs/3.jpg'

export default function Where() {
  return (
     <Row className='cn4'>
      <Col span={12}>
      <div>
        <div className='line3'> </div> <p className='p3'>WHERE YOU GO IS THE KEY</p>
        <h2>Understand Your Map & Timing</h2>
        <p>To start, print out the hiking guide and map. If it’s raining, throw them in a Zip-Lock bag. Read over the guide, study the map, and have a good idea of what to expect. I like to know what my next landmark is as I hike. For example, I’ll read the guide and know that say, in a mile, I make a right turn at the junction..</p>

<Button style={{color: 'rgb(243, 243, 136)'}} type="link" className='re'>read more</Button>
<ArrowRightOutlined style={{color: 'rgb(243, 243, 136)'}}/>
      </div>

      </Col>
      <Col span={12}>
      <img src={dd} alt="dd" />
      </Col>
    </Row>
    
  )
}

