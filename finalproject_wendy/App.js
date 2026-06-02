import React, { Component } from 'react';
import { AppRegistry, Text, View, StyleSheet, ImageBackground, Dimensions, TextInput, TouchableHighlight, Image, ScrollView } from 'react-native';
import Constants from 'expo-constants';

let deviceHeight = Dimensions.get('window').height;
let deviceWidth = Dimensions.get('window').width;

export default class App extends Component {
state = {
  myInput:'Enter Image URI here',
  accountImageInput:'Enter Image URI',
  accountUserInput: 'Enter username',
  pg1:'none',
  pg2:'none',
  pg3:'block',
  postList: [
    {
      imageLink: 'https://assets.vogue.in/photos/667922097830445356ea2be9/3:4/w_2560%2Cc_limit/Paris.jpg',
      likes: 0,
      likeImage: 'https://icons.veryicon.com/png/o/miscellaneous/simple-icon-3/like-284.png',
      posterIndex:0
    },
    {
      imageLink: 'https://s.wsj.net/public/resources/images/BN-XE746_HEART_GR_20180126131538.jpg',
      likes: 0,
      likeImage: 'https://icons.veryicon.com/png/o/miscellaneous/simple-icon-3/like-284.png',
      posterIndex:0
    },


  ],
  userList:[
    {
      handle: 'KarelTheDog',
      imageLink:'https://store.codehs.com/cdn/shop/files/custom-shaped-pillow-16x16-front-66a2a17468b9c_1024x1024.jpg?v=1721934210'
    },
    {
      handle: 'Ellen',
      imageLink:'https://upload.wikimedia.org/wikipedia/commons/b/b6/Image_created_with_a_mobile_phone.png'
    },
    {
      handle: 'Helen',
      imageLink:'https://thumbs.dreamstime.com/b/alcoholic-shots-various-drinks-displayed-counter-nightclub-party-variety-alcoholic-shots-various-drinks-368286214.jpg?w=992'
    },


  ],
  userIndex:1,
}
changePage = (toPage) => {
  this.setState({
    pg1:'none',pg2:'none',pg3:'none',[toPage]:'block',
  })
}
updateLike = (postIndex) => {
  const arr = [...this.state.postList];
  arr[postIndex].likes++;
  arr[postIndex].likeImage = 'https://upload.wikimedia.org/wikipedia/commons/thumb/f/f1/Heart_coraz%C3%B3n.svg/1280px-Heart_coraz%C3%B3n.svg.png',

  this.setState({postList:arr})
}
addUser = () => {
  this.setState({userList:[...this.state.userList, {handle:this.state.accountUserInput, imageLink:this.state.accountImageInput,}],accountUserInput:"Enter username", accountImageInput:"Enter Image URI",})
}
makePost = () => {
  this.setState({postList:[...this.state.postList, {imageLink:this.state.myInput,likes:0,likeImage:'https://icons.veryicon.com/png/o/miscellaneous/simple-icon-3/like-284.png', posterIndex: this.state.userIndex}],myInput:'Enter Image URI here'})
}
changeUser = (newIndex) => {
  this.setState({userIndex:newIndex})
}
render() {
  return (
      <View style = {styles.container}>
      <View style = {styles.header}>
        <Text style = {styles.headerText}>
        Image App
        </Text>
      </View>

      <View style={styles.mainContainer}>
      <ScrollView>

        <View style = {{display:this.state.pg1}}>
          {this.state.postList.map((post)=>(
            <View style={styles.postContainer}>
              <View style = {styles.postRow}>
                <Image
                    source={this.state.userList[post.posterIndex].imageLink}
                    style={{width:deviceWidth*.15,height:deviceWidth*.15, borderRadius:deviceWidth*.1}}
                />
                <Text style = {styles.likeText}>
                {this.state.userList[post.posterIndex].handle}
                </Text>
              </View>

              <Image
                  source={post.imageLink}
                  style={styles.postImage}
              />

              <View style = {styles.postRow}>
                <TouchableHighlight
                underlayColor='transparent'
                onPress = {() => this.updateLike(this.state.postList.indexOf(post))}>
                  <Image
                      source={post.likeImage}
                      style={{width:deviceWidth*.15,height:deviceWidth*.15}}
                  />
                </TouchableHighlight>
                <Text style = {styles.likeText}>
                {post.likes} Likes
                </Text>
              </View>
            </View>
            
          ))}

        </View>        
        </ScrollView>

        <View style = {{display:this.state.pg2}}>
          <View style={styles.mainContainer}>
            <View style = {styles.postRow}>
              <Image
                  source={this.state.userList[this.state.userIndex].imageLink}
                  style={{width:deviceWidth*.15,height:deviceWidth*.15, borderRadius:deviceWidth*.1}}
              />
              <Text style = {styles.likeText}>
              {this.state.userList[this.state.userIndex].handle}
              </Text>
            </View>

            <TextInput
                value={this.state.myInput}
                onChangeText={(myInput) => this.setState({myInput})}
                style={{ width: deviceWidth*.7, height: deviceHeight*.1, padding: 10, fontSize:18, backgroundColor:'sandybrown', color:'white', marginTop:15,}}
            />
            <TouchableHighlight
                onPress={this.makePost}
                underlayColor='transparent'
            >

            <View style={styles.postButton}>
              <Text style= {styles.navText}>
              Post Image
              </Text>
            </View>
            </TouchableHighlight>
          </View>
        </View>
        <View style = {{display:this.state.pg3}}>
          <View style = {styles.mainContainer}>

            <View style = {styles.newRow}>
              <Text style = {styles.likeText}>
              Change Account
              </Text>
            </View>
            <View style = {styles.accountView}>
            <ScrollView>

            {this.state.userList.map((user)=>(
              <TouchableHighlight
              onPress = {() => this.changeUser(this.state.userList.indexOf(user))}>

              <View style = {styles.accountRow}>
                <Image
                    source={user.imageLink}
                    style={{width:deviceWidth*.1,height:deviceWidth*.1, borderRadius:deviceWidth*.1}}
                />
                <Text style = {styles.likeText}>
                {user.handle}
                </Text>
              </View>
              </TouchableHighlight>
            ))}
            </ScrollView>

            </View>
            <View style = {styles.newRow}>
              <Text style = {styles.likeText}>
              Add New Account
              </Text>
            </View>
            <ImageBackground resizeMode='cover'
source={'https://codehs.com/uploads/f65774664d7471e614eb70aee51b1473'} style={{width:deviceWidth,height:deviceHeight*.4}}
            >
            <View style={{alignItems:'center'}}>
            <TextInput
                value={this.state.accountImageInput}
                onChangeText={(accountImageInput) => this.setState({accountImageInput})}
                style={{ width: deviceWidth*.7, height: deviceHeight*.07, padding: 10, fontSize:18, backgroundColor:'sandybrown', color:'white', marginTop:15,}}
            />
            <TextInput
                value={this.state.accountUserInput}
                onChangeText={(accountUserInput) => this.setState({accountUserInput})}
                style={{ width: deviceWidth*.7, height: deviceHeight*.07, padding: 10, fontSize:18, backgroundColor:'sandybrown', color:'white', marginTop:5,marginBottom:7}}
            />

            <TouchableHighlight
                onPress={this.addUser}
                underlayColor='transparent'
            >

            <View style={styles.accountButton}>
              <Text style= {styles.navText}>
              Create Account
              </Text>
            </View>
            </TouchableHighlight>
            </View>
            </ImageBackground>
          </View>
        </View>
      </View> 

      <View style = {styles.navbar}>
        <TouchableHighlight
            onPress={() => this.changePage('pg1')}
            underlayColor='transparent'
        >
          <View style={styles.navButton}>
            <Text style=  {styles.navText}>
            Feed
            </Text>
          </View>
        </TouchableHighlight>
        <TouchableHighlight
            onPress={() => this.changePage('pg2')}
            underlayColor='transparent'
        >
          <View style={styles.navButton}>
            <Text style=  {styles.navText}>
            Post
            </Text>
          </View>
        </TouchableHighlight>
        <TouchableHighlight
            onPress={() => this.changePage('pg3')}
            underlayColor='transparent'
        >
          <View style={styles.navButton}>
            <Text style=  {styles.navText}>
            Account
            </Text>
          </View>
        </TouchableHighlight>
    
      </View>
      </View>
  )
}
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "white",
  },
  header:{
    height: deviceHeight*.15,
    width:deviceWidth,
    backgroundColor:'sandybrown',
    justifyContent:'center',
    alignItems:'center',
    borderTopWidth:4,
    borderBottomWidth:4,
    borderColor:'deeppink',
  },
  headerText:{
    fontSize:35,
    color:'white',
    textAlign:'center', 
  },
  mainContainer:{
    height:deviceHeight*.70,
    width:deviceWidth,
    alignItems:'center',

  },
  navbar:{
    height:deviceHeight*.15,
    width:deviceWidth,
    alignItems:'center',
    justifyContent:'space-evenly',
    flexDirection:'row',
    backgroundColor:'sandybrown',
    borderTopWidth:4,
    borderBottomWidth:4,
    borderColor:'deeppink',

  },
  postImage:{
    height:deviceHeight*.50,
    width:deviceWidth,
  },
  postContainer:{
    height:deviceHeight*.70,
    width:deviceWidth,

  },
  postRow:{
    height:deviceHeight*.1,
    width:deviceWidth,
    flexDirection:'row',
    alignItems:'center',
    padding:5,


  },
  likeText:{
    color:'deeppink',
    fontSize:20,
    marginLeft:10,
  },
  navButton:{
    height:deviceHeight*.1,
    width:deviceWidth*.3,
    justifyContent:'center',
    alignItems:'center',
    borderColor:'deeppink',
    borderWidth:3,
    backgroundColor:'white',

  },
  navText:{
    fontSize:20,
    color:'deeppink',
    textAlign:'center',
  },
  postButton:{
    marginTop:deviceHeight*.02,
    height:deviceHeight*.08,
    width:deviceWidth*.4,
    justifyContent:'center',
    alignItems:'center',
    borderColor:'deeppink',
    borderWidth:3,
    backgroundColor:'white',

  },
  accountRow:{
    height:deviceHeight*.07,
    width:deviceWidth*.95,
    flexDirection:'row',
    alignItems:'center',
    padding:5,
    backgroundColor:'sandybrown',
    margin:2.5,
    


  },
  accountView:{
    height:deviceHeight*.2,
    width:deviceWidth*.95,
    
  },
  newRow:{
    height:deviceHeight*.07,
    width:deviceWidth,
    flexDirection:'row',
    alignItems:'center',
    padding:5,

  },
  accountButton:{
    marginTop:deviceHeight*.02,
    height:deviceHeight*.08,
    width:deviceWidth*.3,
    justifyContent:'center',
    alignItems:'center',
    borderColor:'deeppink',
    borderWidth:3,
    backgroundColor:'white',

  }




})