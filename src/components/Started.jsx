import { Button, Col, Row } from "antd";
import {ArrowRightOutlined} from '@ant-design/icons';
import start from "./imgs/start.jpg";

export default function Started() {
  return (
    <Row className="container2">
      <Col span={12}>
        <div>
          <div className="line"></div>
          <p className="p1"> GET STARTED</p>
          <h2>What level of hiker are you?</h2>
          <p>
            Determining what level of hiker you are can be an important tool
            when planning future hikes. This hiking level guide will help you
            plan hikes according to different hike ratings set by various
            websites like All Trails and Modern Hiker. What type of hiker are
            you – novice, moderate, advanced moderate, expert, or expert
            backpacker?{" "}
          </p>
          <Button style={ { marginTop: '20px',marginLeft:'30%', color: 'rgb(243, 243, 136)', }} className='button' type="link">read more</Button>
              <ArrowRightOutlined  style={{color: 'rgb(243, 243, 136)'}}/>
        </div>
      </Col>
      <Col span={12}>
        <img src={start} alt="start" />
      </Col>
    </Row>
  );
}
