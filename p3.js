function calculateAiCost(tokensUsed){

     if (typeof tokensUsed !== "number" || isNaN(tokensUsed) || tokensUsed < 0) {
    return "Invalid";
  }

 if (tokensUsed <= 500) {
  return 0;
 }
const extraTokens = tokensUsed - 500;
const costPerToken = Math.floor (extraTokens / 100) ;
const totalCost = extraTokens * costPerToken;


 return totalCost;
}
