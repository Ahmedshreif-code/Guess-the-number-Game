import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
@Component({
  selector: 'app-gess-the-number',
  imports: [CommonModule,FormsModule],
  templateUrl: './gess-the-number.html',
  styleUrl: './gess-the-number.scss'
})
export class GessTheNumber {
secretNumber=this.generateRandomNumber()
attemptsleft=10
guessedNumber?:number
feedbackmessage=''
gameover=false
animateFeedback = false;


private static readonly MAX_NUMBER=100
private static readonly MAX_ATTEMPTS=10

private generateRandomNumber(): number {
return Math.floor(Math.random()*GessTheNumber.MAX_NUMBER)+1;
}

public isValid(guess?:number):boolean{
  return(guess!==undefined&& guess>=1 && guess<=GessTheNumber.MAX_NUMBER)
}

submitGuess():void{
  if(!this.isValid(this.guessedNumber)){
    this.feedbackmessage=`Enter the number bettwen 1 and ${GessTheNumber.MAX_NUMBER}`
    return
  }
  this.attemptsleft--
  this.evaluateGuess()
  this.triggerAnimation();
}

private evaluateGuess():void{
if(this.guessedNumber===this.secretNumber){
  this.endGame(true)
}
else if(this.attemptsleft===0){
  this.endGame(false)
}
else{
  this.feedbackmessage=this.guessedNumber!>this.secretNumber
  ?'Too High! try again':'Too Low! try again'
}
}

private endGame(isWin:boolean):void{
this.gameover=true
this.feedbackmessage=isWin? 'Congratulation! you guessed the correct number!':`Game over! the correct number is ${this.secretNumber} `

}
resetGame():void{
this.secretNumber=this.generateRandomNumber()
this.attemptsleft=GessTheNumber.MAX_ATTEMPTS
this.guessedNumber=undefined
this.feedbackmessage=''
this.gameover=false
 this.animateFeedback = false;
}

private triggerAnimation(): void {
    this.animateFeedback = false;
    setTimeout(() => this.animateFeedback = true, 1);
  }

}
