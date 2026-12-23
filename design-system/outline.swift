// Run from design-system with a PostScript font name or a local font file.
// Only the two shaped brand strings are exported. No font files are copied.
import Foundation
import CoreText

let source = CommandLine.arguments[1]
let font: CTFont
if FileManager.default.fileExists(atPath: source) {
    let url = URL(fileURLWithPath: source)
    guard let provider = CGDataProvider(url: url as CFURL), let face = CGFont(provider) else { fatalError("Invalid font") }
    font = CTFontCreateWithGraphicsFont(face, 1000, nil, nil)
} else {
    font = CTFontCreateWithName(source as CFString, 1000, nil)
    precondition(CTFontCopyPostScriptName(font) as String == source, "Font unavailable")
}
func outline(_ string: String) -> [String:Any] {
    let text = NSAttributedString(string:string, attributes:[NSAttributedString.Key(kCTFontAttributeName as String): font])
    let line = CTLineCreateWithAttributedString(text)
    let merged = CGMutablePath()
    for run in CTLineGetGlyphRuns(line) as! [CTRun] {
        let n = CTRunGetGlyphCount(run)
        var glyphs = [CGGlyph](repeating:0,count:n)
        var points = [CGPoint](repeating:.zero,count:n)
        CTRunGetGlyphs(run,CFRange(),&glyphs)
        CTRunGetPositions(run,CFRange(),&points)
        for i in 0..<n {
            // Optical spacing at 1000 units per em, following the supplied artwork.
            let shifts: [CGFloat] = [0, -26, -73, -120]
            if i == n-1 {
                // Match the flat terminal of the lowercase t at y=0…110.
                let dot = string == "t." ? CGRect(x:382,y:0,width:110,height:110)
                                         : CGRect(x:1891,y:-6,width:160,height:160)
                merged.addEllipse(in: dot)
                continue
            }
            let path = CTFontCreatePathForGlyph(font, glyphs[i], nil)!
            merged.addPath(path,transform:CGAffineTransform(translationX:points[i].x+shifts[i],y:points[i].y))
        }
    }
    let b = merged.boundingBoxOfPath
    var d = ""
    merged.applyWithBlock { ptr in
        let e = ptr.pointee
        func point(_ i:Int) -> String {
            String(format:"%.3f %.3f ",e.points[i].x-b.minX,b.maxY-e.points[i].y)
        }
        switch e.type {
        case .moveToPoint: d += "M"+point(0)
        case .addLineToPoint: d += "L"+point(0)
        case .addQuadCurveToPoint: d += "Q"+point(0)+point(1)
        case .addCurveToPoint: d += "C"+point(0)+point(1)+point(2)
        case .closeSubpath: d += "Z"
        @unknown default: fatalError("Unknown curve")
        }
    }
    return ["width":b.width,"height":b.height,"d":d]
}
let result: [String:Any] = ["font":CTFontCopyPostScriptName(font) as String,"symbol":outline("t."),"wordmark":outline("tasc.")]
let data = try JSONSerialization.data(withJSONObject: result,options:[.prettyPrinted,.sortedKeys])
print(String(decoding:data,as:UTF8.self))
