

function averageResponseTime(times) {
 
  if (!Array.isArray(times)) {
    return "Invalid";
  }


  if (times.length === 0) {
    return "Invalid";
  }


  for (let i = 0; i < times.length; i++) {
    if (typeof times[i] !== "number" || isNaN(times[i])) {
      return "Invalid";
    }
  }

  let total = 0; 
 
 {
    total = total + times[i]; 
  }

  return total / times.length;
}