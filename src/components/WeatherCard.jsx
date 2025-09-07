
function WeatherCard(props) {
  return <div>
    <p>Location: {props.location || "Unknown"}</p>
    <p>Temperature: {props.temp}"C</p>

    </div>;
}
export default WeatherCard;