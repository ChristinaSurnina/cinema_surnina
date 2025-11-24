import { Card, Row, Col, Typography } from 'antd';
import "./UserCard.css";

const { Text } = Typography;

function UserCard(props){
    return(
    <Card className='user-card'>
      <Row gutter={[8, 8]}>
        <Col span={6} className="user-card-values">
          <Text>имя</Text> <br />
          <Text>почта</Text> <br />
          <Text>роль</Text> <br />
          <Text>любимые жанры</Text>
        </Col>

        <Col span={18} className="user-card-values">
          <Text>{props.name}</Text> <br />
          <Text>{props.email}</Text> <br />
          <Text>{props.role}</Text> <br />
          <Text>{props.genres}</Text>
        </Col>
      </Row>
    </Card>
    );    
}

export default UserCard;