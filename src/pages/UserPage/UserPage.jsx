import { Typography, Row, Col} from "antd";
import "./UserPage.css";
import { userData } from "../../utils/mockData";
import UserCard from "../../components/UserCard/UserCard";
import MovieCard from "../../components/MovieCard/MovieCard";

function UserPage() {
    return(
      <div id = "user-page">
        <div>
         <Typography.Title level = {3} className="title-left"><b>Обо мне</b></Typography.Title>
        <UserCard 
            name="Кристина Сурнина"
            email="korgi@mail.ru"
            role="автор статей"
            genres="триллер, драма, фэнтези"
        />
         </div>
        <div>
        <Typography.Title level = {3} className="title-left"><b>Сохраненные фильмы</b></Typography.Title>
         <Row gutter={[40, 40]}>
          {userData.map((item) => (
            <Col span={8}>
              <MovieCard title={item.title} year={item.year} />
            </Col>
          ))}
        </Row>
        </div>
      </div>
    );
}

export default UserPage;