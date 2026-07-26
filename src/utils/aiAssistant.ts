export interface AiExplanation {
  errorType: string
  lineNum: number | null
  summary: string
  fixSuggestion: string
  correctedCodeSnippet?: string
}

export function parseAndExplainError(rawError: string, code: string): AiExplanation {
  const lines = code.split('\n')
  
  // Extract line number if present in Python Traceback
  let lineNum: number | null = null
  const lineMatch = rawError.match(/File "<exec>", line (\d+)/) || rawError.match(/line (\d+)/)
  if (lineMatch) {
    lineNum = parseInt(lineMatch[1], 10)
  }

  const offendingLineText = lineNum && lineNum <= lines.length ? lines[lineNum - 1].trim() : ''

  // 0. TimeoutError (Infinite Loop / Heavy Execution)
  if (rawError.includes('TimeoutError')) {
    return {
      errorType: 'TimeoutError (Infinite Loop / Heavy Process)',
      lineNum: null,
      summary: 'Aapka code 15 seconds tak chalne ke baad bhi finish nahi hua (Lag / Hang lag raha tha).',
      fixSuggestion: 'Check karein ki kya while loop me condition (e.g. i += 1) miss ho gayi hai, ya koi aisa loop hai jo endlessly chal raha hai.',
    }
  }

  // 1. SyntaxError
  if (rawError.includes('SyntaxError')) {
    if (rawError.includes('unexpected EOF') || rawError.includes('was never closed')) {
      return {
        errorType: 'SyntaxError (Unclosed Bracket/Quote)',
        lineNum,
        summary: `Line ${lineNum || 'end'}: Code me bracket '(' ya quotes ' " ' band nahi kiya hai.`,
        fixSuggestion: `Apne code me check karein ki saare parentheses ( ), brackets [ ], aur quotes match ho rahe hain.`,
      }
    }
    if (rawError.includes('invalid syntax')) {
      return {
        errorType: 'SyntaxError (Galat Syntax)',
        lineNum,
        summary: lineNum ? `Line ${lineNum} me syntax ki galti hai: "${offendingLineText}"` : 'Syntax me koi galti hai.',
        fixSuggestion: `Check karein ki 'if', 'for', 'def', 'while' ke aage colon (:) lagaya hai ya nahi, aur spelling sahi hai.`,
      }
    }
    if (rawError.includes('expected \':\'')) {
      return {
        errorType: 'SyntaxError (Colon Missing)',
        lineNum,
        summary: lineNum ? `Line ${lineNum} me end me colon (:) missing hai.` : 'Colon (:) bhool gaye hain.',
        fixSuggestion: `Statement ke aage colon (:) lagayein. Example: if x > 5:`,
      }
    }
  }

  // 2. IndentationError
  if (rawError.includes('IndentationError')) {
    return {
      errorType: 'IndentationError (Space/Tab Galti)',
      lineNum,
      summary: lineNum ? `Line ${lineNum} me indentation (spacing) galat hai.` : 'Code ke start me extra space ya missing space hai.',
      fixSuggestion: `Python me block (if/for/def ke andar) ke niche 4 spaces (Tab) ka gap zaroori hota hai. Space bar se barabar spacing check karein.`,
    }
  }

  // 3. NameError
  if (rawError.includes('NameError')) {
    const nameMatch = rawError.match(/name '(\w+)' is not defined/)
    const varName = nameMatch ? nameMatch[1] : 'variable'
    return {
      errorType: 'NameError (Undefined Variable)',
      lineNum,
      summary: `Variable or Function '${varName}' define nahi kiya gaya hai pehle.`,
      fixSuggestion: `'${varName}' ki spelling check karein ya isko use karne se pehle value assign karein (e.g. ${varName} = 10).`,
    }
  }

  // 4. TypeError
  if (rawError.includes('TypeError')) {
    return {
      errorType: 'TypeError (Galat Data Type)',
      lineNum,
      summary: lineNum ? `Line ${lineNum} me alag-alag data types ko aapas me mila rahe hain.` : 'Data type match nahi ho raha hai.',
      fixSuggestion: `String aur Integer ko combine karne ke liye str() use karein (e.g. "Age: " + str(age)).`,
    }
  }

  // 5. ZeroDivisionError
  if (rawError.includes('ZeroDivisionError')) {
    return {
      errorType: 'ZeroDivisionError (Divide by Zero)',
      lineNum,
      summary: lineNum ? `Line ${lineNum} me kisi number ko 0 se divide karne ki koshish ki gayi.` : 'Zero (0) se division allowed nahi hai.',
      fixSuggestion: `Denominator check karein ki vo 0 na ho.`,
    }
  }

  // 6. IndexError
  if (rawError.includes('IndexError')) {
    return {
      errorType: 'IndexError (List Limit Out)',
      lineNum,
      summary: lineNum ? `Line ${lineNum} me list ki range se bahar ka element access karne ki koshish ki.` : 'List index out of range.',
      fixSuggestion: `List me kitne elements hain (len(list)) check karein. Remember Python 0-indexed hota hai.`,
    }
  }

  // 7. KeyError
  if (rawError.includes('KeyError')) {
    const keyMatch = rawError.match(/KeyError: (.*)/)
    const keyName = keyMatch ? keyMatch[1] : 'key'
    return {
      errorType: 'KeyError (Missing Dict Key)',
      lineNum,
      summary: `Dictionary me key ${keyName} exist nahi karti.`,
      fixSuggestion: `dict.get(${keyName}) use karein taaki error na aaye, ya key ki spelling check karein.`,
    }
  }

  // Generic fallback
  return {
    errorType: 'Python Runtime Error',
    lineNum,
    summary: lineNum ? `Line ${lineNum} me error aayi hai: "${offendingLineText}"` : 'Code execute hone me galti aayi hai.',
    fixSuggestion: `Error message traceback padhein aur line ${lineNum || ''} ke variable/syntax ko verify karein.`,
  }
}
