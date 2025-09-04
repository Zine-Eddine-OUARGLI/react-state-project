import { Component } from "react";
import "./App.css";

class App extends Component {
  constructor(props) {
    super(props);
    this.state = {
      Person: {
        fullName: "John Doe",
        bio: "A passionate developer.",
        imgSrc: "/imgs/john-doe.jpg",
        profession: "Software Engineer",
      },
      shows: false,
      timeInterval: 0,
    };
    this.intervalId = null;
  }

  componentDidMount() {
    this.startInterval();
  }

  componentWillUnmount() {
    clearInterval(this.intervalId);
  }

  startInterval = () => {
    clearInterval(this.intervalId);
    this.setState({ timeInterval: 0 });
    this.intervalId = setInterval(() => {
      this.setState((prevState) => ({
        timeInterval: prevState.timeInterval + 1,
      }));
    }, 1000);
  };

  handleToggle = () => {
    this.setState(
      (prevState) => ({
        shows: !prevState.shows,
      }),
      () => {
        if (this.state.shows) {
          this.startInterval();
        } else {
          clearInterval(this.intervalId);
        }
      }
    );
  };

  render() {
    const { Person, shows, timeInterval } = this.state;
    return (
      <div className="App">
        <button className="toggle-btn" onClick={this.handleToggle}>
          {shows ? "Hide Profile" : "Show Profile"}
        </button>
        {shows && (
          <div className="profile-card">
            <img
              src={Person.imgSrc}
              alt={Person.fullName}
              className="profile-img"
            />
            <h2 className="profile-name">{Person.fullName}</h2>
            <p className="profile-bio">{Person.bio}</p>
            <h4 className="profile-prof">{Person.profession}</h4>
            <div className="profile-timer">
              Time since profile shown: {timeInterval} seconds
            </div>
          </div>
        )}
      </div>
    );
  }
}

export default App;
