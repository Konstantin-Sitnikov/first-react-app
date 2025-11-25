//import logo from './logo.svg';
import './App.css';


function ImageContainer () {
      return <img src="https://blog.skillfactory.ru/wp-content/uploads/2025/11/02_325h325.png" itemprop="url image" alt="Фото"></img>
    }

function LinkContainer ({content}) {
	return (<a href='https://blog.skillfactory.ru/'><ImageContainer /> </a>)

}


function DivContainer ({content}) {
  return <div>{content}</div>
}

function App() {

    return (
        <DivContainer> 
          <ImageContainer /> 
        </DivContainer>
  );

 
}

export default App;
