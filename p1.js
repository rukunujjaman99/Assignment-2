function matchWinner (teamAGoals, teamBGoals) {
if (typeof teamAGoals !== 'number' || typeof teamBGoals !== 'number') {
    return 'Invalid input';
  }

  if (teamAGoals > teamBGoals) {
    return 'Team A wins';
  } else if (teamBGoals > teamAGoals) {
    return 'Team B wins';
  } else {
    return 'It\'s a draw';
  }
}


