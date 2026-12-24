(function (cjs, an) {

var p; // shortcut to reference prototypes
var lib={};var ss={};var img={};
lib.ssMetadata = [];


(lib.AnMovieClip = function(){
	this.actionFrames = [];
	this.ignorePause = false;
	this.gotoAndPlay = function(positionOrLabel){
		cjs.MovieClip.prototype.gotoAndPlay.call(this,positionOrLabel);
	}
	this.play = function(){
		cjs.MovieClip.prototype.play.call(this);
	}
	this.gotoAndStop = function(positionOrLabel){
		cjs.MovieClip.prototype.gotoAndStop.call(this,positionOrLabel);
	}
	this.stop = function(){
		cjs.MovieClip.prototype.stop.call(this);
	}
}).prototype = p = new cjs.MovieClip();
// symbols:



(lib.bubble1 = function() {
	this.initialize(img.bubble1);
}).prototype = p = new cjs.Bitmap();
p.nominalBounds = new cjs.Rectangle(0,0,600,528);


(lib.bubble2 = function() {
	this.initialize(img.bubble2);
}).prototype = p = new cjs.Bitmap();
p.nominalBounds = new cjs.Rectangle(0,0,512,448);


(lib.hand = function() {
	this.initialize(img.hand);
}).prototype = p = new cjs.Bitmap();
p.nominalBounds = new cjs.Rectangle(0,0,489,800);


(lib.num = function() {
	this.initialize(img.num);
}).prototype = p = new cjs.Bitmap();
p.nominalBounds = new cjs.Rectangle(0,0,79,59);


(lib.veilig = function() {
	this.initialize(img.veilig);
}).prototype = p = new cjs.Bitmap();
p.nominalBounds = new cjs.Rectangle(0,0,560,311);// helper functions:

function mc_symbol_clone() {
	var clone = this._cloneProps(new this.constructor(this.mode, this.startPosition, this.loop, this.reversed));
	clone.gotoAndStop(this.currentFrame);
	clone.paused = this.paused;
	clone.framerate = this.framerate;
	return clone;
}

function getMCSymbolPrototype(symbol, nominalBounds, frameBounds) {
	var prototype = cjs.extend(symbol, cjs.MovieClip);
	prototype.clone = mc_symbol_clone;
	prototype.nominalBounds = nominalBounds;
	prototype.frameBounds = frameBounds;
	return prototype;
	}


(lib.veilig_1 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.instance = new lib.veilig();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.veilig_1, new cjs.Rectangle(0,0,560,311), null);


(lib.unibol2 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.score = new cjs.Text("0", "bold 110px 'Bree'", "#16DE70");
	this.score.name = "score";
	this.score.textAlign = "center";
	this.score.lineHeight = 164;
	this.score.lineWidth = 248;
	this.score.parent = this;
	this.score.setTransform(125.95,2);

	this.shape = new cjs.Shape();
	this.shape.graphics.f("#125C30").s().p("AAVBHIAAhWQAAgNgDgFQgEgIgKAAQgJAAgGAIQgHAHAAAKIAABXIglAAIAAhvIgDgZIAgAAIACAQQAPgVAZAAQArAAAAAwIAABdg");
	this.shape.setTransform(159.075,152.05);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#125C30").s().p("AgoA1QgQgSAAgfQAAggASgUQASgYAeAAQAVAAAMAKQAMALAAAUQABAshKADQACAMAHAHQAIAJAOAAQARAAAQgLIALAZQgEAEgLAEQgRAGgSAAQgfAAgQgTgAgLgiQgHAKgBAPQAPAAAKgEQAQgHABgLQgBgOgOAAQgMAAgHALg");
	this.shape_1.setTransform(145.6,152.25);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#125C30").s().p("AggBRQgHgKAAgXIAAiPIAmAAIAAAzIAiAAIAAAdIgiAAIAAA+QAAAUAQAAQAIAAAIgFIAJAYQgPAKgVAAQgbAAgJgPg");
	this.shape_2.setTransform(134.925,149.925);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#125C30").s().p("AAVBHIAAhWQAAgNgDgFQgEgIgKAAQgJAAgGAIQgHAHAAAKIAABXIglAAIAAhvIgDgZIAgAAIACAQQAPgVAZAAQArAAAAAwIAABdg");
	this.shape_3.setTransform(121.975,152.05);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#125C30").s().p("Ag6AWIAAhbIAmAAIAABVQAAANADAGQAEAHALAAQAHAAAHgHQAHgHAAgJIAAhYIAlAAIAABvIADAZIggAAIgCgPIgBAAQgNASgYAAQgtAAAAgwg");
	this.shape_4.setTransform(107.525,152.425);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#125C30").s().p("Ag8BjIAAi7QAegKAbAAQBAAAAABIQgBAigPATQgQATgbAAQgMAAgMgGIAAA7gAgWhBIAABNQAHAFAOAAQAXAAAAgpQAAgsgbAAQgIAAgJADg");
	this.shape_5.setTransform(93.2,154.875);

	this.instance = new lib.bubble2();
	this.instance.setTransform(0,0,0.4922,0.4911);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape},{t:this.score}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.unibol2, new cjs.Rectangle(0,0,252,220), null);


(lib.stam = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#C4987B").s().p("AgUgTQAAAAAAAAQgBgBAAAAQAAgBABAAQAAgBAAAAIADgBIAnAVIgGAag");
	this.shape.setTransform(-5.1368,-106.7979,2.2972,2.2972);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#C4987B").s().p("AgVgCIAngUQAAgBAAAAQABAAAAAAQAAAAABAAQAAABAAAAQABAAAAABQABAAAAAAQAAABAAAAQgBABAAABIgkAqg");
	this.shape_1.setTransform(5.1874,-99.5017,2.2972,2.2972);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#C4987B").s().p("AgoJqQAAqqAVlZQAKitAKgjQAKAzAKC1QAUFoAAKDg");
	this.shape_2.setTransform(-0.575,-61.8);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-10.1,-123.6,20.299999999999997,123.6);


(lib.bush2 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#5EC26F").s().p("AjNEgQg/AAgugtQgtgtAAhAQAAguAZgmQAYgnArgSQgYg6AZg7QAYg7A7gZQA9gZA8AcQAyhDBSgNQBRgMBDAyQA3ApASBCQATBCgbA/QA6AkAPBBQAOBCgjA4QgXAjgkAUQgkAVgrAAg");
	this.shape.setTransform(0.0103,-28.799);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-36,-57.6,72,57.6);


(lib.bush1 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#69D97C").s().p("AiYDeQggAAgcgPQgcgQgRgcQgcgsALgyQAMgzAsgaQgUgyAOgyQAOgzAqgfQA0gnA/AKQA+AKAnAyQAwgUAtATQAuAUATAsQATAtgTAuQAgANAUAeQAUAeAAAjQAAAygkAiQgiAjgyAAg");
	this.shape.setTransform(0.0076,-22.177);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-27.8,-44.3,55.6,44.3);


(lib.thing3 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Laag_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#505050").s().p("AigDlQg0hKAAibQAAiWA7hNQA4hIBlAAQDRAAAAEpQAACcg3BLQg1BHhqAAQhrAAg0hHgAg+iZQgZAxAABxQAABnAYAvQAVAoAqAAQAqAAAVgoQAZgxAAhvQAAhsgYguQgUgpgqAAQgrAAgVArg");
	this.shape.setTransform(22.9749,-77.4976,0.4954,0.4954);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#505050").s().p("AigDlQg0hKAAibQAAiWA7hNQA4hIBlAAQDRAAAAEpQAACcg4BLQg1BHhpAAQhrAAg0hHgAg+iZQgZAxAABxQAABnAYAvQAVAoAqAAQAqAAAVgoQAZgxAAhvQAAhsgYguQgUgpgqAAQgrAAgVArg");
	this.shape_1.setTransform(-0.9045,-77.4976,0.4954,0.4954);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#505050").s().p("AiJEiIAAhgIBnAAIAAlaIhsA4IgvhSIC0hvIBsAAIgIBgIAAGDIBjAAIAABgg");
	this.shape_2.setTransform(-23.3347,-77.4109,0.4954,0.4954);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#FFFFFF").s().p("Al8OGQiwhLiHiHQiHiHhLiwQhNi2AAjHQAAjGBNi2QBLiwCHiIQCHiHCwhKQC2hNDGAAQDHAAC2BNQCwBKCHCHQCHCIBLCwQBNC2AADGQAADHhNC2QhLCwiHCHQiHCHiwBLQi2BNjHAAQjGAAi2hNg");
	this.shape_3.setTransform(0.5691,-76.6309,0.4368,0.4368);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("rgba(0,0,0,0.4)").s().p("AifBEQhJgFg5gLQg5gKgggNQgfgOgBgPQABgOAfgOQAggNA5gKQA5gKBJgGQBMgFBTgBQBTABBMAFQBKAGA5AKQA4AKAgANQAhAOAAAOQAAAPghAOQggANg4AKQg5ALhKAFQhMAGhTAAQhTAAhMgGg");
	this.shape_4.setTransform(0.5,-0.9);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#FF5A5F").s().p("AjUH4QhigqhLhLQhNhMgphjQgrhlAAhvQAAhvArhlQAphiBNhLQBLhNBigpQBmgrBuAAQBvAABlArQBjApBMBNQBLBLAqBiQArBlAABvQAABvgrBlQgqBjhLBMQhMBLhjAqQhlArhvAAQhuAAhmgrg");
	this.shape_5.setTransform(0.55,-76.65);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-54.1,-131.3,109.4,137.8);


(lib.thing2 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Laag_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#D8B09E").s().p("AAdC6QhEgDgthIQgqhEADhVQAChWAqgjQAegaAvAEIACAHQAAADgOAEQgXAEgOAHQg3AbgCBRQgDBvA5BAQAqAwApAAQAmAAAXgpQATghAAgiQAAhcgugvQgdgfgaAAQgWAAgPAUQgNARAAAVQAABDAWAlQAQAcASAAQASAAAJgPQAIgNAAgVQAAgLgKgWQgLgXgBgFIABgEQABgDAGAAQAJAAAKAZQALAXAAAVQAAAegPARQgOAQgXAAQgiAAgUgxQgRgqAAg5QAAgkAagUQAUgQAVAAQAmAAAjAuQArA3AABVQAAAtgcAnQgcAmgkAAIgEAAg");
	this.shape.setTransform(-54.157,-15.8224);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#FBCDB8").s().p("Ah8GVQiSiNg6jPQg4jLBMiuQBJimCOggQCHgeB6CFQB3CBAwDfQAvDcg1CrQg1Cth+AVQgSACgRAAQhvAAh8h3g");
	this.shape_1.setTransform(-53.9355,-16.0082,0.4955,0.4955);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#B08265").s().p("ApGBfQBFgQBXgLQDsgdDSgNID8gQQBpgKBmggQBsgiDJhYQjfCYj1ApQhPAOhOABIhQgBQhwAAjCATQjjAXiCAgQgTAFi8AXQB5gpBUgTg");
	this.shape_2.setTransform(14.5541,-49.1329,0.4955,0.4955);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#B08265").s().p("AhaA0IC0gOQBcgJAogNQAzgQAAgcQAAgQgTgJQgTgMgjAAQgsAAgoAMQgoAKAAANQAAANANAHQANAHAZgCIAOgDQgGACgQADQgPADgHAAQgPAAgKgLQgIgJAAgMQAAgbA1gMQAlgJApAAQA0AAAYASQARAMAAATQAAAfgdARQgdARhFAKQgcAEmkAhQBRgRB0gMg");
	this.shape_3.setTransform(-11.65,-30.05);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#B08265").s().p("AqtDsQCDgGBygjQBYgcBrg5QA9ggCChIQB4g/BxgpIDihQQBMgXDMgpQhLAfkOBdQj9BYhQAhQgVAKhHAsQhSA0g3AcQjHBqirAAQghgBg8gGg");
	this.shape_4.setTransform(31.9133,-26.4353,0.4955,0.4955);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#B08265").s().p("AydCUQEDhbC0AHQCLAFEIANQDXAFB5ggQBUgWHMi+QIBjWCAgtQgBBxg4B0QjOBdkJBgQoUDFklAKQksAMlaBjQisAyhuAvQguiOgkh/g");
	this.shape_5.setTransform(8.2749,-10.9396,0.4955,0.4955);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#CD9776").s().p("AzwkzQCOgkDNgpQGbhSE+gaQA4gEBTgLQBZiBAwguIAugQQAxgKAUAZIgQCIQDogvDuhJQB3glBIgbQgDACBXA/QBqBVBKBcQD1EviVE5QjNBdkJBhQoVDEkkALQktAMlZBjQitAyhuAvQi9pMg7nDgANQrbIAAAAIAAAAg");
	this.shape_6.setTransform(4.1904,-26.5452,0.4955,0.4955);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("rgba(0,0,0,0.498)").s().p("AnJC7QhagCgygPQgygQAAgcQAAgcAygkQAygiBagkQBZgkB2ghQB3gjCDgZQCCgaB5gMQB0gMBbABQBZACAyAPQAzAQAAAcQAAAcgzAkQgyAihZAjQhbAmh0AhQh5AiiCAZQiDAah3ANQhlAKhQAAIgaAAg");
	this.shape_7.setTransform(-0.7,-4.3894);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_7},{t:this.shape_6},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-71.4,-62.8,138.3,77.2);


(lib.Symbol1 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FFFFFF").s().p("AmlIvQjoivgpkfQgokfCvjoQCvjoEggoQCNgTCIAkQCEAjBtBTQDpCvAoEgQAoEeivDoQivDokgAoQg1AIgzAAQjiAAi8iPg");
	this.shape.setTransform(70.2,70.1826);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbol1, new cjs.Rectangle(0,0,140.4,140.4), null);


(lib.stripes = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#D1D3D4").s().p("AUoBZIiOixIA6AAICVCxgA1oBZICVixIA9AAIiPCxg");
	this.shape.setTransform(-0.3763,157.425,0.8702,1);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-120.8,148.5,240.89999999999998,17.900000000000006);


(lib.steer = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#25DC71").s().p("Ah4B4QgxgxAAhHQAAhFAxgzQAzgxBFAAQBHAAAxAxQAyAzAABFQAABHgyAxQgxAyhHAAQhFAAgzgyg");
	this.shape.setTransform(27,27);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	// Layer_1
	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#E6F4EB").s().p("Ai+C/QhPhQAAhvQAAhuBPhQQBQhPBuAAQBvAABQBPQBPBQAABuQAABvhPBQQhQBPhvAAQhuAAhQhPg");
	this.shape_1.setTransform(27,27);

	this.timeline.addTween(cjs.Tween.get(this.shape_1).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.steer, new cjs.Rectangle(0,0,54,54), null);


(lib.star = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FF965A").s().p("ABBDIQgvgZgRgLQgeATgkASIgzAaQgFADgHAAQgKAAgGgIQgGgHAAgJQAIhGAQhAQhMhBgYgqIgBgBQgEgJAEgJQADgKAJgEQAegMBqgEQAphzAXgYQAHgGAJAAQAJAAAHAGQAZAZAnByQBrAEAcAMIACACQAJAEACAJQADAKgFAIQgXAqhNBBQASBFAGBBIAAABQAAAJgHAIQgGAGgKAAQgJAAg2geg");
	this.shape.setTransform(22.988,23);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.star, new cjs.Rectangle(0,0,46,46), null);


(lib.square_red = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FF5A5F").s().p("AgqNuIAA7bIBVAAIAAbbg");
	this.shape.setTransform(0.025,-87.825);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.square_red, new cjs.Rectangle(-4.3,-175.6,8.7,175.6), null);


(lib.square_green = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#3ADD7E").s().p("AgqNuIAA7bIBVAAIAAbbg");
	this.shape.setTransform(0.025,-87.825);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.square_green, new cjs.Rectangle(-4.3,-175.6,8.7,175.6), null);


(lib.thing4 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Laag_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#C8CCFF").s().p("AkgA2Qh4gXAAgfQAAgeB4gXQB4gWCoAAQCpAAB4AWQB4AXAAAeQAAAfh4AXQh4AWipAAQioAAh4gWg");
	this.shape.setTransform(12.5358,10.1402,0.4302,0.4302);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#C8CCFF").s().p("An9A8QjTgYAAgkQAAgiDTgZQDTgZEqAAQErAADTAZQDUAZAAAiQAAAkjUAYQjTAZkrAAQkqAAjTgZg");
	this.shape_1.setTransform(-16.7484,-2.2166,0.4302,0.4302);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#949BFF").s().p("AhaDzQh+gNhEgXQg8gUgFgYQgEgXAtgTQAsgUBMgJQAogFAPgMQANgLgHgOQgHgMgVgMQgVgMgagEQgmgHiOgTQiGgShLgPQj2guAAg9QAAhEDAgXQCWgRGKAAQFuAACrAgQC6AiAABPQAAAdggATQgZAOgwAKQg0AKgTAFQgfAJADAMQADAMA8AKQAkAGBgALQBaAMAvANQBDAUAOAcQAYAzg1AqQg3Ash2ALQiVAOiPACIgZAAQjFAAjNgWg");
	this.shape_2.setTransform(-0.526,13.3546);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-84.3,-13.1,167.6,53);


(lib.thing1 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Laag_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#07BE54").s().p("AgyA0QgIgzAegaQAcgaA1AAQAABnhlAAIgCAAg");
	this.shape.setTransform(4.9874,-144.0889,1.2112,1.2112);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#FF5A5F").s().p("AANCTQhOAAgmgoQgjglAAhCQABg/ApgqQAuguBOAAQA0AAAdAWQAfAWgBAqQAAAcgNATQgLAQgWALQglAUhKAAIgHAAIABAHQADARAPAKQAOAJAYAAQAnABAngVIAbBAQg2AchEAAIgCgBgAgKhCQgPAQgBAbIAAAGIAGAAQAiAAAQgLQAPgKAAgRQAAgNgIgGQgHgFgKAAIgBAAQgSAAgLANg");
	this.shape_1.setTransform(-1.5703,-116.867,1.2112,1.2112);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#FFFFFF").s().p("AkdHpQgZnkAfnwQEbgvEaAzQAZHsggHnQiIAXiJAAQiRAAiSgag");
	this.shape_2.setTransform(0.2849,-122.7275,1.2124,1.2124);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#21C465").s().p("Ag1A1QgXgYAAgdQABgdAXgYQAYgXAdAAQAdABAYAXQAXAYAAAdQgBAdgXAYQgYAXgdAAQgcgBgZgXg");
	this.shape_3.setTransform(0.69,-48.8309,0.9143,0.9143);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#3ADF7F").s().p("AkkJ9QAakMA2kOQBYm7CIkxQBiAFBYANQAiAFAZAcQAZAcABAhQAYIdgeIYQgDAhgZAcQgZAcgiAEQiAARiAAAQhxAAhxgNg");
	this.shape_4.setTransform(9.525,-115.9488,1.2124,1.2124);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#23D06B").s().p("AkjMmQgqgGgggkQgggkgCgqIgCg+QgZqMAkqSQACgrAhgjQAfgjArgGQA6gIA5gEQEegYEgAoQAjAGkDMrQiDGWiHGVQhpgGhogPg");
	this.shape_5.setTransform(-5.4215,-116.351,0.9518,0.9518);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("rgba(0,0,0,0.298)").s().p("AiEAvQg/gEgvgIQgvgHgbgIQgagKAAgKQAAgKAagJQAbgJAvgHQAvgHA/gEQBAgEBEAAQBFAABAAEQA+AEAwAHQAvAHAbAJQAbAJAAAKQAAAKgbAKQgbAIgvAHQgwAIg+AEQhAAEhFAAQhEAAhAgEg");
	this.shape_6.setTransform(-0.25,1.025);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_6},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-44.6,-195.1,89.7,201.2);


(lib.toestel = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(255,255,255,0.149)").s().p("AlXLzQAck6A+lDQBloMCflqQBrAFBxAOQAoAGAeAhQAeAhACAoQAfJ9gfJ8QgCAogeAhQgeAhgoAFQigAWifAAQh+AAh9gOg");
	this.shape.setTransform(9.025,0.0241);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#7C82D7").s().p("AguAvQgVgUgBgbQABgZAVgVQAUgVAagBQAaABAWAVQAUAVAAAZQAAAbgUAUQgWAVgaABQgZgBgVgVg");
	this.shape_1.setTransform(0.7,65.625);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#25DC71").s().p("AgbAeQgLgKABgQQAAgPAMgNQALgMAPgCQAQgCALAKQALAKgBAQQAAAPgMANQgMANgPACIgFAAQgMAAgJgJg");
	this.shape_2.setTransform(25.678,46.0562);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#FFFFFF").s().p("AjUAgQgQgCgMgNQgMgOgBgPQgBgRALgKQALgKARACQDXAXDYgOQAQgBAMALQALAKgBARQAAAQgMANQgMANgQACQhRAGhRAAQiEAAiEgRg");
	this.shape_3.setTransform(-5.4221,46.9469);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#E6E6E6").s().p("AlSAzIgGiCQFYAtFZgtIgHCCQipAdipAAQioAAiqgdg");
	this.shape_4.setTransform(-0.25,46.5875);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#25DC71").s().p("AhbBaQgRAAgMgMQgLgLAAgRIgBhlQAAgQAMgMQAMgLAQAAQBiABBVAEQARABALAMQAMALAAAQIACBiQAAAQgMALQgMALgQAAg");
	this.shape_5.setTransform(16.15,-19.326);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#25DC71").s().p("AhqBAQgJgJAAgNIABhLQAAgNAJgKQAKgJANgBQBGgBBggFQANgBAJAJQAKAIgBANIgCBHQAAAOgKAKQgJAKgOACQhWAHhNACIgBABQgMAAgKgKg");
	this.shape_6.setTransform(17.4513,29.6999);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#B3B2B2").s().p("AiUB5QgZgBgRgRQgRgSgBgYIgBiBQAAgYARgRQARgQAZAAIEtAAQAZAAARARQARARAAAYIgBCFQAAAZgRARQgRARgYABIhPAAQhuAAhugFg");
	this.shape_7.setTransform(-8.175,6.3829);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f("#25DC71").s().p("ACcCGQiYgIieADQgZAAgRgRQgSgRAAgZIACiKQABgZARgTQASgSAYgBQCWgFCXAPQAZACASATQASATAAAZIAFCGQAAAYgRARQgQAPgXAAIgDAAg");
	this.shape_8.setTransform(7.575,-45.6596);

	this.shape_9 = new cjs.Shape();
	this.shape_9.graphics.f("#FFFFFF").s().p("AlRJEQgipEAipEQFRg5FSA5QAiJEgiJEQipAeipAAQioAAipgeg");
	this.shape_9.setTransform(-0.2625,-6.4);

	this.shape_10 = new cjs.Shape();
	this.shape_10.graphics.f("#FFFFFF").s().p("AlOJEQggpEAgpDQFOg5FOA5QAiJDgiJEQinAdinAAQimAAiogdg");
	this.shape_10.setTransform(-0.25,-6.425);

	this.shape_11 = new cjs.Shape();
	this.shape_11.graphics.f("#949BFF").s().p("AlBLsQgogFgeghQgeghgCgoQgGiHgFiGIAArfQAFiHAGiGQACgoAeghQAeghAogFQE/gsFAAsQAnAFAeAhQAdAhADAoQAfJ8gfJ9QgCAogeAhQgeAhgnAFQihAWifAAQigAAifgWg");
	this.shape_11.setTransform(0,0.025);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_11},{t:this.shape_10},{t:this.shape_9},{t:this.shape_8},{t:this.shape_7},{t:this.shape_6},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-43.4,-77,86.9,154);


(lib.signal = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_3
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#949BFF").s().p("ABPHsQhOgug6hDQg8hDgjhUQhZjSBXjTQBXjUDRhYQAQgHAPAHQAPAGAHAPQAGAQgGAPQgHAPgPAHQiyBMhLC0QhJC0BLC0QA+CSCIBPQAOAJAEAQQAEAQgIAOQgFAJgKAGQgJAFgLAAQgKAAgKgFg");
	this.shape.setTransform(-7.2003,0.0125);

	this.timeline.addTween(cjs.Tween.get(this.shape).to({_off:true},6).wait(3));

	// Layer_2
	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#949BFF").s().p("AAyFqQh1hFg1h9QgfhMgBhQQAAhPAfhLQAfhMA4g5QA3g5BLgfQAQgHAPAHQAQAGAGAPQAHAQgHAPQgGAPgPAHQg9AZgtAuQgsAugZA8QgYA9AAA/QAABAAaA8QAqBlBeA3QAOAJAEAQQAFAQgJAOQgMAUgXAAQgKAAgKgFg");
	this.shape_1.setTransform(6.3625,2.2625);
	this.shape_1._off = true;

	this.timeline.addTween(cjs.Tween.get(this.shape_1).wait(3).to({_off:false},0).wait(6));

	// Layer_1
	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#949BFF").s().p("AAOC/Qg+gkgchDQgihSAhhSQAihSBRgjQAQgGAPAGQAPAGAHAQQAGAPgGAQQgGAPgQAHQgzAVgUA0QgVAzAVAzQARAqAnAWQAOAJAFAQQAEAQgIAOQgMAVgXAAQgLAAgJgGg");
	this.shape_2.setTransform(17.5562,3.2625);

	this.timeline.addTween(cjs.Tween.get(this.shape_2).to({_off:true},3).wait(3).to({_off:false},0).wait(3));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-27,-49.7,54,99.5);


(lib.thing5 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Laag_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#A7A7A7").s().p("AkgA2Qh4gXAAgfQAAgeB4gXQB4gWCoAAQCpAAB4AWQB4AXAAAeQAAAfh4AXQh4AWipAAQioAAh4gWg");
	this.shape.setTransform(12.5358,10.1402,0.4302,0.4302);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#A7A7A7").s().p("An9A8QjTgYAAgkQAAgiDTgZQDTgZEqAAQErAADTAZQDUAZAAAiQAAAkjUAYQjTAZkrAAQkqAAjTgZg");
	this.shape_1.setTransform(-16.7484,-2.2166,0.4302,0.4302);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#505050").s().p("AhaDzQh+gNhEgXQg8gUgFgYQgEgXAtgTQAsgUBMgJQAogFAPgMQANgLgHgOQgHgMgVgMQgVgMgagEQgmgHiOgTQiGgShLgPQj2guAAg9QAAhEDAgXQCWgRGKAAQFuAACrAgQC6AiAABPQAAAdggATQgZAOgwAKQg0AKgTAFQgfAJADAMQADAMA8AKQAkAGBgALQBaAMAvANQBDAUAOAcQAYAzg1AqQg3Ash2ALQiVAOiPACIgZAAQjFAAjNgWg");
	this.shape_2.setTransform(-0.526,13.3546);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-84.3,-13.1,167.6,53);


(lib.thing2_1 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Laag_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#505050").s().p("AigDlQg0hKAAibQAAiWA7hNQA4hIBlAAQDRAAAAEpQAACcg3BLQg1BHhqAAQhrAAg0hHgAg+iZQgZAxAABxQAABnAYAvQAVAoAqAAQAqAAAVgoQAZgxAAhvQAAhsgYguQgUgpgqAAQgrAAgVArg");
	this.shape.setTransform(22.9749,-77.4976,0.4954,0.4954);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#505050").s().p("AigDlQg0hKAAibQAAiWA7hNQA4hIBlAAQDRAAAAEpQAACcg4BLQg1BHhpAAQhrAAg0hHgAg+iZQgZAxAABxQAABnAYAvQAVAoAqAAQAqAAAVgoQAZgxAAhvQAAhsgYguQgUgpgqAAQgrAAgVArg");
	this.shape_1.setTransform(-0.9045,-77.4976,0.4954,0.4954);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#505050").s().p("AiJEiIAAhgIBnAAIAAlaIhsA4IgvhSIC0hvIBsAAIgIBgIAAGDIBjAAIAABgg");
	this.shape_2.setTransform(-23.3347,-77.4109,0.4954,0.4954);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#FFFFFF").s().p("Al8OGQiwhLiHiHQiHiHhLiwQhNi2AAjHQAAjGBNi2QBLiwCHiIQCHiHCwhKQC2hNDGAAQDHAAC2BNQCwBKCHCHQCHCIBLCwQBNC2AADGQAADHhNC2QhLCwiHCHQiHCHiwBLQi2BNjHAAQjGAAi2hNg");
	this.shape_3.setTransform(0.5691,-76.6309,0.4368,0.4368);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("rgba(0,0,0,0.4)").s().p("AifBEQhJgFg5gLQg5gKgggNQgfgOgBgPQABgOAfgOQAggNA5gKQA5gKBJgGQBMgFBTgBQBTABBMAFQBKAGA5AKQA4AKAgANQAhAOAAAOQAAAPghAOQggANg4AKQg5ALhKAFQhMAGhTAAQhTAAhMgGg");
	this.shape_4.setTransform(0.5,-0.9);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#FF5A5F").s().p("AjUH4QhigqhLhLQhNhMgphjQgrhlAAhvQAAhvArhlQAphiBNhLQBLhNBigpQBmgrBuAAQBvAABlArQBjApBMBNQBLBLAqBiQArBlAABvQAABvgrBlQgqBjhLBMQhMBLhjAqQhlArhvAAQhuAAhmgrg");
	this.shape_5.setTransform(0.55,-76.65);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-54.1,-131.3,109.4,137.8);


(lib.thing0 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Laag_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FFFFFF").s().p("AECBbIAAhQQACgLgIgKQgHgIgMABQgPgCgKAMQgKAPACATIAABAIgcAAIAAi1IAcAAIAAAuQAAANgCALIACAAQAGgKAKgEQAKgGANAAQAvAAAAAvIAABUgAA9BbIBAiqIAaAAIhACqgAAOBbIAAhQQABgLgHgKQgGgIgLABQgOgBgJALQgJANABAQIAABFIgbAAIAAhQQABgLgHgKQgGgIgLABQgOgBgJALQgJAPABATIAABAIgbAAIAAiAIAVAAIAEARIABAAQAGgKAKgFQAMgFAKAAQAeAAAKAVIACAAQAGgKAKgFQAMgGAMAAQASgBAOANQAMAPgBAUIAABUgAjJBbIgqg5IgPANIAAAsIgbAAIAAi1IAbAAIgBBxIABAAIA2g8IAgAAIg0A2IA3BKg");
	this.shape.setTransform(0.925,-59.375);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#FFFFFF").s().p("Ah6CcIAWg+QAsAXAwACQAYAAAOgKQAOgMAAgSQAAgcgcgeQgiANgdAEIgSg2QA0gLAWgNQAegQAAgaQAAgRgMgKQgKgIgRAAQggAAg1AkIgngxQA8g0BQgBQAxAAAdAZQAaAXAAAlQAAAZgNAVQgMAWgUAMQAyAtAAAxQAAAtgeAdQgkAig/AAQg/AAg3gcg");
	this.shape_1.setTransform(-14.1,-91.75);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#FFFFFF").s().p("AhhCMQghgtAAhfQAAhcAlgvQAigsA+AAQCAAAAAC1QAABggiAuQghAshAAAQhCAAgfgsgAgmhdQgPAeAABEQAABAAPAcQANAZAZAAQAaAAANgZQAPgdAAhEQAAhCgOgdQgNgYgZgBQgbABgNAag");
	this.shape_2.setTransform(15.375,-91.75);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#FFFFFF").s().p("AgQGeQhOgChfgEQhtgFgYgFQgcgHgUgVQgVgVgFgcQgDgZgGiDQgHiHAAgwQAAg9AFhmQAFh1AGgYQAPg5AzgMQAZgFB3gIQCAgJBJABQBXABBdAFQCJAHARAKQAUALALAPQAQAVACAgQAPDhAABJQAAA7gFB7QgFCLgGAUQgOA0gxAKQgdAFhwAJQh9AJhGAAgAi/l2QhwAIgVAFQghAHgKAnQgFAVgFBwQgFBpAAA7QAAAxAHCHQAGB/ADAXQAEATANAPQAOAOAUAFQAUAEBoAFQBeAEBSACQBBABCFgKQB1gJAcgFQARgDAJgJQAJgJAFgTQAFgQAFiEQAFh7AAg+QAAgogGhrQgFhYgEg9QgCgXgKgOQgHgKgPgIQgNgGhugGQhsgGhYgBIgKAAQhKAAh6AIg");
	this.shape_3.setTransform(0.925,-80.3514);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#949BFF").s().p("AgSHRQhfgChwgFQh5gGgagFQgcgGgUgVQgUgVgFgdQgEgagHiYQgHidAAg4QAAhHAFh6QAHiFAGgZQAOg4AxgMQAdgGCJgJQCVgKBUABQBpABB8AHQCKAIAPAIQAUAMALAOQAPAVACAgQAEA8AGBnQAHCGAAAxQAABGgFCPQgGCggGAVQgHAYgNAOQgOAQgaAFQgjAHiLAKQiIAKhNAAIgSAAg");
	this.shape_4.setTransform(0.925,-80.3425);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("rgba(0,0,0,0.4)").s().p("AifBEQhJgFg5gLQg5gKgggNQgfgOgBgPQABgOAfgOQAggNA5gKQA5gKBJgGQBMgFBTgBQBTABBMAFQBKAGA5AKQA4AKAgANQAhAOAAAOQAAAPghAOQggANg4AKQg5ALhKAFQhMAGhTAAQhTAAhMgGg");
	this.shape_5.setTransform(0.5,-0.9);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-45.5,-126.8,92.9,133.3);


(lib._log = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#D8B09E").s().p("AAdC6QhEgDgthIQgqhEADhVQAChWAqgjQAegaAvAEIACAHQAAADgOAEQgXAEgOAHQg3AbgCBRQgDBvA5BAQAqAwApAAQAmAAAXgpQATghAAgiQAAhcgugvQgdgfgaAAQgWAAgPAUQgNARAAAVQAABDAWAlQAQAcASAAQASAAAJgPQAIgNAAgVQAAgLgKgWQgLgXgBgFIABgEQABgDAGAAQAJAAAKAZQALAXAAAVQAAAegPARQgOAQgXAAQgiAAgUgxQgRgqAAg5QAAgkAagUQAUgQAVAAQAmAAAjAuQArA3AABVQAAAtgcAnQgcAmgkAAIgEAAg");
	this.shape.setTransform(-51.907,8.3776);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#FBCDB8").s().p("Ah8GVQiSiNg6jPQg4jLBMiuQBJimCOggQCHgeB6CFQB3CBAwDfQAvDcg1CrQg1Cth+AVQgSACgRAAQhvAAh8h3g");
	this.shape_1.setTransform(-51.6855,8.1918,0.4955,0.4955);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#B08265").s().p("ApGBfQBFgQBXgLQDsgdDSgNID8gQQBpgKBmggQBsgiDJhYQjfCYj1ApQhPAOhOABIhQgBQhwAAjCATQjjAXiCAgQgTAFi8AXQB5gpBUgTg");
	this.shape_2.setTransform(16.8041,-24.9329,0.4955,0.4955);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#B08265").s().p("AhaA0IC0gOQBcgJAogNQAzgQAAgcQAAgQgTgJQgTgMgjAAQgsAAgoAMQgoAKAAANQAAANANAHQANAHAZgCIAOgDQgGACgQADQgPADgHAAQgPAAgKgLQgIgJAAgMQAAgbA1gMQAlgJApAAQA0AAAYASQARAMAAATQAAAfgdARQgdARhFAKQgcAEmkAhQBRgRB0gMg");
	this.shape_3.setTransform(-9.4,-5.85);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#B08265").s().p("AqtDsQCDgGBygjQBYgcBrg5QA9ggCChIQB4g/BxgpIDihQQBMgXDMgpQhLAfkOBdQj9BYhQAhQgVAKhHAsQhSA0g3AcQjHBqirAAQghgBg8gGg");
	this.shape_4.setTransform(34.1633,-2.2353,0.4955,0.4955);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#B08265").s().p("AydCUQEDhbC0AHQCLAFEIANQDXAFB5ggQBUgWHMi+QIBjWCAgtQgBBxg4B0QjOBdkJBgQoUDFklAKQksAMlaBjQisAyhuAvQguiOgkh/g");
	this.shape_5.setTransform(10.5249,13.2604,0.4955,0.4955);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#CD9776").s().p("AzwkzQCOgkDNgpQGbhSE+gaQA4gEBTgLQBZiBAwguIAugQQAxgKAUAZIgQCIQDogvDuhJQB3glBIgbQgDACBXA/QBqBVBKBcQD1EviVE5QjNBdkJBhQoVDEkkALQktAMlZBjQitAyhuAvQi9pMg7nDgANQrbIAAAAIAAAAg");
	this.shape_6.setTransform(6.4404,-2.3452,0.4955,0.4955);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("rgba(0,0,0,0.498)").s().p("AnJC7QhagCgygPQgygQAAgcQAAgcAygkQAygiBagkQBZgkB2ghQB3gjCDgZQCCgaB5gMQB0gMBbABQBZACAyAPQAzAQAAAcQAAAcgzAkQgyAihZAjQhbAmh0AhQh5AiiCAZQiDAah3ANQhlAKhQAAIgaAAg");
	this.shape_7.setTransform(1.55,19.8106);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_7},{t:this.shape_6},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-69.1,-38.6,138.2,77.2);


(lib.road = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#F3EBC8").s().p("Eg8YAMnMBEegaBIAVAAMhCgAa1QSdoD0wHPgEArzgDHQrdktt9llIgEAAIAaAAUAh2AM7AH1ADfIAAAsIwnm0g");
	this.shape.setTransform(165.85,106.075);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.lf(["#C2A1B0","#405763"],[0,1],75.1,-144.4,75.1,144.4).s().p("Eg69AWbIAA0BMBBWgY0IKxAAMAp0ARMIAAbpg");
	this.shape_1.setTransform(176.125,163.35);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#B4BF9D").s().p("Eg9kAK5MAk3gM4MAhdgLTILmAAMApPAOpIAAB4UgqDAKEgpFAAAQ0IAAz5iag");
	this.shape_2.setTransform(158.175,104.9401);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.lf(["#D7F0DB","#B4DAB9"],[0,1],113.9,-6.9,113.8,-79.3).s().p("EgjSgGdUAkxgGiACiAADQBTACDSgIQC8gGBrAFQCjAICEAlQEEA/EtAiQDvAaE+ANQivBCldCSQl4Cei1BGUgKsAEKgq/AMTg");
	this.shape_3.setTransform(3.05,85.999);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.lf(["#D7F0DB","#B4DAB9"],[0,1],-27,14.1,-26.9,-57.7).s().p("AlGAkQi0hFl6ifQlbiSixhDQE/gNDugaQEtgiEFg/QCEglCigHQBrgGC8AHQDRAHBTgCQCjgDJNgrQByJRhWKSQv2lCqskMg");
	this.shape_4.setTransform(414.549,61.05);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.road, new cjs.Rectangle(-235.9,-1.5,791.4,308.4), null);


(lib.ramp = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.rf(["#FFFFFF","#B9E4F3"],[0,1],59.9,70,0,59.9,70,138).s().p("A7kK4Qn5ozJbs8MA5NAAAIAAVvg");
	this.shape.setTransform(-59.9072,-69.6);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-259.4,-139.2,399,139.2);


(lib.purple_copy = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// timeline functions:
	this.frame_0 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(9));

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FFFFFF").s().p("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");
	this.shape.setTransform(65.175,61.55);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#FFFFFF").s().p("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");
	this.shape_1.setTransform(63.375,61.825);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#FFFFFF").s().p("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");
	this.shape_2.setTransform(67.8,63.3);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#FFFFFF").s().p("AoxEwQgFgFAAgHQAAgNANgJQgIgBgFgGQgFgGgBgNQABgPAIgHQAIgIANAAQANAAAKAFIAAAtIAAAPQgCAcgYAAQgKAAgGgDgAopEhQAAAIAIAAQAHAAADgGQACgEAAgLIAAgIQgUAKAAALgAoqDmQgDAFAAAIQAAAJACAFQACAFAIAAQAFAAAEgDQADgDAAgFIAAgaIgKgBQgGAAgFAGgAiREUQgCgCAAgEQAAgDACgCQADgDADAAQAEAAADADQACACAAADQAAADgCADQgCACgEAAQgEAAgDgCgAm3EUQgGgBgEgCIAAhQIAOAAIAAAaQAFgFAJAAQALAAAHAIQAGAHAAAOQAAAjgdAAIgNgCgAmwDjQgDACAAAEIAAAgQAEACAGAAQAOABAAgXQgBgVgNAAQgEABgDACgAn1ENQgGgIgBgOQABgOAHgJQAIgKANAAQAKAAAFAEQAFAEAAAJQAAAMgNAFQgJAEgMgBQAAAHADAEQAFAFAHAAQAHAAAIgGIAFAKIgHAEQgHADgIAAQgOAAgHgJgAnqDmQgEAFABAHQAHABAFgDQAJgDAAgGQAAgHgHAAQgHAAgEAGgAi6EPQgDgEAAgJIAAhBIAOAAIAAAWIARAAIAAAMIgRAAIAAAfQABAJAHAAQAFgBAEgCIADAKQgGADgJAAQgMAAgEgGgAlWEBIAAgqIAOAAIAAAnQAAAGACADQACADAFABQAFgBAEgDQADgEAAgEIAAgoIAOAAIAAAzIABAKIgLAAIgBgHIgBAAQgGAIgLAAQgUAAAAgUgAjWEUIgMgVIgIACIAAATIgOAAIAAhTIAOAAIAAAiQAHgNAOAAQAGAAAEADQAEAEAAAIQAAANgNAIIAOAagAjlDoQgFAHAAAHQAJgBAFgEQAGgEAAgGQAAgFgFgBQgFAAgFAHgAkVEUIAAg9IAOAAIAAA9gAmBEUIAAgzIgBgKIAMAAIABAJQACgEAEgEQAEgCAFAAQAFAAAEACIgDANQgEgDgEAAQgFAAgDAEQgCADgBAFIAAAmgAiPD/IgCgNQABgHACgEQACgDAFgEIAFgFQADgDAAgEQAAgIgHAAQgGAAgIADIgDgLQAKgEAIABQATgBABATQgBAHgDAFQgDAEgGAFIgFAEQgCACABADIAAAOgAkUDMQgCgCAAgEQAAgDACgCQADgCADgBQADABADACQACACAAADQAAAEgCACQgDADgDgBQgEABgCgDgAIVCzQgFgFgBgHQAAgMAOgJQgIgCgGgFQgFgHAAgMQAAgPAJgIQAHgIAOAAQANABAJAEIAAAuIAAAPQgCAcgYAAQgKAAgFgEgAIdClQAAAIAIgBQAGAAAEgFQACgFAAgLIAAgIQgUAKAAAMgAIcBpQgEAFAAAJQAAAJACAEQADAGAIAAQAFAAADgDQADgDABgGIAAgZIgKgBQgHAAgEAFgAkLCxIAAhZQAAgWAVAAQAJAAAHAEIgDAJQgFgCgHAAQgHgBgBALIAAAEIASAAIAAAMIgSAAIAABKgAHZCQQgGgHAAgOQAAgOAHgKQAJgJANgBQAJAAAFAFQAFAEABAIQgBAMgNAGQgIADgNAAQABAGADAFQAEAEAIAAQAHAAAHgFIAFAKIgHADQgHADgHAAQgOAAgIgJgAHkBpQgDAFAAAIQAHAAAGgDQAJgCgBgHQAAgGgGgBQgHABgFAFgAEZCQQgGgHgBgOQABgOAHgKQAIgJANgBQAKAAAFAFQAFAEAAAIQAAAMgNAGQgJADgMAAQAAAGADAFQAFAEAHAAQAHAAAIgFIAFAKIgHADQgIADgHAAQgOAAgHgJgAEkBpQgEAFABAIQAHAAAFgDQAJgCAAgHQAAgGgHgBQgHABgEAFgADSB8QABgQAHgJQAIgKANAAIAKACIAAgXIAOAAIAABIIABALIgMAAIgBgGIgBAAQgFAJgLgBQgYAAAAgdgADkBqQgDAHAAAKQAAATAMAAQAFAAAEgCQADgDAAgEIAAgfIgJgCQgIAAgEAGgABbCRQgHgIAAgPQAAgRAJgJQAIgGALgBQAaAAAAAfQAAAQgIAJQgIAJgMgBQgMAAgHgIgABjB4QAAAWAMAAQAMAAAAgUQAAgWgMAAQgMAAAAAUgAALCQQgHgHAAgOQAAgOAIgKQAHgJAOgBQAJAAAFAFQAGAEgBAIQAAAMgNAGQgIADgMAAQgBAGAEAFQAFAEAGAAQAIAAAIgFIAEAKIgHADQgHADgHAAQgPAAgGgJgAAVBpQgDAFAAAIQAHAAAGgDQAIgCAAgHQABgGgIgBQgGABgFAFgAhdCQQgGgHAAgOQAAgOAHgKQAJgJANgBQAJAAAFAFQAFAEABAIQgBAMgNAGQgIADgNAAQABAGADAFQAEAEAIAAQAHAAAHgFIAFAKIgHADQgHADgHAAQgOAAgIgJgAhSBpQgDAFAAAIQAHAAAGgDQAJgCgBgHQAAgGgGgBQgHABgFAFgAijB8QAAgQAHgJQAJgKANAAIAKACIAAgXIANAAIAABIIABALIgMAAIAAgGIgBAAQgGAJgLgBQgXAAAAgdgAiSBqQgDAHAAAKQAAATAMAAQAGAAADgCQAEgDAAgEIAAgfIgJgCQgIAAgFAGgAkvCUQgCgFAAgIIAAhDIAOAAIAABAQAAAGABACQACACAEAAQADAAAEgCIADAKQgGADgJAAQgKAAgEgFgAllCQQgGgHgBgOQABgOAHgKQAIgJANgBQAKAAAFAFQAFAEAAAIQAAAMgNAGQgJADgMAAQAAAGADAFQAFAEAHAAQAHAAAIgFIAFAKIgHADQgIADgHAAQgOAAgHgJgAlaBpQgEAFABAIQAHAAAFgDQAJgCAAgHQAAgGgHgBQgHABgEAFgAn1CQQgGgHgBgOQABgOAHgKQAIgJANgBQAKAAAFAFQAFAEAAAIQAAAMgNAGQgJADgMAAQAAAGADAFQAFAEAHAAQAHAAAIgFIAFAKIgHADQgHADgIAAQgOAAgHgJgAnqBpQgEAFABAIQAHAAAFgDQAJgCAAgHQAAgGgHgBQgHABgEAFgAo8B8QABgQAHgJQAIgKANAAIAKACIAAgXIAOAAIAABIIABALIgMAAIgBgGIgBAAQgFAJgLgBQgYAAAAgdgAoqBqQgDAHAAAKQAAATAMAAQAFAAAEgCQADgDAAgEIAAgfIgJgCQgIAAgEAGgAGgCPQgIAKgMAAQgUAAAAgVIAAgpIAOAAIAAAmQAAAGABADQACAEAGAAQAEAAADgDQADgEAAgEIAAgoIAPAAIAAAmIABAJQABAEAGAAQALAAABgYQAAgLgFgQIAPAAQADAOAAAMQAAARgFAJQgIAKgMAAQgMAAgEgKgAjgCTQgDgFAAgJIAAhBIAPAAIAAAXIAQAAIAAAMIgQAAIAAAeQAAAJAHAAQAFAAAEgCIADAJQgGAEgKAAQgMAAgDgGgAFNCXIAAgyIgCgKIANAAIABAJQACgFAEgDQAEgCAFgBQAFAAAEACIgDANQgEgCgEAAQgFAAgDADQgCAEgBAFIAAAlgAC4CXIAAglQABgHgCgDQgCgEgGAAQgEAAgEAEQgEAEABAFIAAAmIgPAAIAAgxIgBgLIAMAAIACAHQAGgIAMgBQATAAAAAVIAAApgAgqCXIAAgIIAagpIgaAAIAAgLIApAAIAAAIIgbAqIAcAAIAAAKgAmGCXIAAgmQABgNgKAAQgEAAgEAEQgDAEAAAEIAAAnIgPAAIAAhTIAPAAIAAAcQAFgGALgBQATAAAAAWIAAAogAkQA0IAAhSQANgEALAAQAcAAAAAgQAAAOgGAJQgHAIgMAAQgHAAgFgEIAAAbgAkBgWIAAAkQAEADAGAAQAHAAADgGQADgFAAgIQAAgVgQABIgHAAgAHJAUQgHgIABgNQgBgOAIgJQAIgKAOAAQAJAAAEAEQAGAFAAAHQAAAMgNAGQgJADgMAAQAAAGAEAEQAEAFAHAAQAIAAAHgFIAEAJIgHAEQgHADgGAAQgPAAgHgJgAHUgSQgDAFgBAIQAIAAAGgDQAIgDAAgGQAAgHgHAAQgHAAgEAGgAE4AUQgGgIAAgNQAAgOAHgJQAIgKAOAAQAJAAAFAEQAFAFAAAHQABAMgNAGQgJADgNAAQABAGADAEQAEAFAIAAQAHAAAIgFIAEAJIgHAEQgHADgHAAQgOAAgIgJgAFEgSQgEAFAAAIQAHAAAGgDQAJgDAAgGQgBgHgGAAQgIAAgDAGgAD/AbQgGgBgEgCIAAhQIAOAAIAAAbQAFgFAKAAQALAAAGAHQAHAIAAAOQAAAigdAAIgOgCgAEHgVQgDADgBAEIAAAeQAFACAGAAQANAAAAgVQAAgUgNAAQgEAAgDACgADAAbQgHgBgEgCIAAhQIAOAAIAAAbQAGgFAJAAQALAAAGAHQAHAIAAAOQAAAigdAAIgNgCgADHgVQgEADAAAEIAAAeQAFACAFAAQAOAAAAgVQAAgUgNAAQgEAAgDACgACBAUQgGgIAAgNQAAgOAHgJQAJgKANAAQAJAAAFAEQAGAFAAAHQAAAMgOAGQgIADgMAAQAAAGADAEQAEAFAIAAQAHAAAHgFIAFAJIgHAEQgHADgHAAQgOAAgIgJgACMgSQgDAFAAAIQAHAAAGgDQAIgDAAgGQABgHgIAAQgGAAgFAGgAgOAUQgGgIAAgNQAAgOAHgJQAJgKAMAAQAJAAAFAEQAGAFAAAHQAAAMgOAGQgIADgLAAQAAAGADAEQADAFAIAAQAHAAAHgFIAFAJIgHAEQgHADgHAAQgNAAgIgJgAgDgSQgDAFAAAIQAGAAAGgDQAIgDAAgGQABgHgIAAQgGAAgEAGgAiMAVQgHgIAAgPQABgRAIgJQAIgGALAAQAaAAAAAeQABAQgJAJQgHAIgNAAQgMAAgHgIgAiEgEQAAAWAMAAQANAAAAgUQAAgVgNAAQgMAAAAATgAo1AaQgGgBgCgCIADgKQAKAFAHAAQAKAAAAgIQAAgDgDgCIgIgDQgJgCgDgCQgGgFAAgIQAAgJAHgFQAGgFAJAAQAOAAAIAIIgHAJQgHgHgIABQgEAAgBABQgDACAAADQAAAEADACIAIADQAIADAEADQAGAEAAAHQAAAKgGAFQgGAFgLAAQgGAAgHgDgAk3AWQgCgEAAgJIAAhBIAOAAIAAAYIAQAAIAAALIgQAAIAAAdQAAAKAHgBQAFABAEgDIADAKQgFADgKAAQgMABgEgHgAmoAAQAAgQAIgJQAIgJAPAAQAKAAALAEIAAAtIABAMIgMAAIAAgGIgBAAQgFAHgLAAQgYAAAAgcgAmaAAQAAASAMAAQAGABADgEQAEgDAAgEIAAgeQgEgBgFAAQgQAAAAAXgAIgAbIAAglQAAgHgBgCQgCgEgGAAQgFAAgEAEQgDADAAAFIAAAmIgPAAIAAgxIAAgKIALAAIACAHQAGgJANAAQATAAAAAVIAAAogAGPAbIAAglQAAgHgBgCQgCgEgGAAQgEAAgEAEQgEADABAFIAAAmIgPAAIAAgxIgBgKIAMAAIABAHQAHgJAMAAQATAAAAAVIAAAogABhAbIAAglQAAgNgJAAQgFAAgEAEQgDADAAAFIAAAmIgPAAIAAhTIAPAAIAAAcQAGgGAKAAQAUAAgBAVIAAAogAguAbIAAglQAAgHgCgCQgCgEgFAAQgFAAgEAEQgDADAAAFIAAAmIgPAAIAAgxIgBgKIANAAIABAHQAHgJAMAAQASAAABAVIAAAogAitAbIAAglQAAgNgJAAQgFAAgDAEQgDADAAAFIAAAmIgPAAIAAhTIAPAAIAAAcQAFgGALAAQATAAAAAVIAAAogAlkAbIAAgxIgCgKIAMAAIABAJQADgGAEgCQADgDAFAAQAGAAAEACIgDANQgEgDgEAAQgGAAgCADQgDAEgBAFIAAAlgAnCAbIAAglQAAgHgCgCQgCgEgFAAQgEAAgEAEQgDADAAAFIAAAmIgOAAIAAglQAAgGgBgDQgDgEgFAAQgFAAgDAEQgDADAAAFIAAAmIgOAAIAAgxIgBgKIALAAIACAHQAGgJALAAQAMAAAFAJQAFgJANAAQASAAAAAVIAAAogAC/hnQgHgIAAgPQAAgOAIgIQAHgKAOAAQAJAAAFAEQAGAEgBAIQAAAMgNAFQgIAEgMAAQgBAHAEAEQAFAEAGAAQAIABAIgGIAEAKIgHADQgHAEgHAAQgPgBgGgIgADJiPQgDAGAAAHQAHAAAGgDQAIgCAAgHQABgGgIAAQgGAAgFAFgACIhnQgHgIAAgPQAAgOAIgIQAHgKAOAAQAJAAAFAEQAGAEgBAIQAAAMgMAFQgJAEgMAAQAAAHADAEQAFAEAGAAQAIABAIgGIAEAKIgHADQgHAEgHAAQgPgBgGgIgACTiPQgEAGAAAHQAHAAAGgDQAJgCAAgHQAAgGgIAAQgGAAgEAFgAA8hhQgFgBgDgDIAEgKQAJAGAIgBQAKABAAgIQAAgDgEgDIgHgCQgJgEgEgCQgFgFAAgHQgBgKAHgFQAGgFAJABQAOgBAIAJIgGAIQgIgGgHAAQgEAAgCACQgCABgBADQAAAFADABIAIADQAJADAEADQAFAFAAAIQABAJgHAFQgGAFgKABQgHAAgHgDgAglhnQgHgIABgPQgBgOAIgIQAIgKAOAAQAJAAAEAEQAFAEAAAIQAAAMgMAFQgJAEgMAAQAAAHAEAEQAEAEAHAAQAIABAGgGIAEAKIgGADQgHAEgGAAQgPgBgHgIgAgaiPQgDAGgBAHQAHAAAHgDQAIgCAAgHQAAgGgHAAQgHAAgEAFgAhrh9QgBgPAIgJQAIgKAOABIAJABIAAgXIAOAAIAABHIABAMIgMAAIgBgGIgBAAQgGAJgKAAQgXAAAAgfgAhaiOQgDAGgBAKQAAAVANgBQAFAAADgDQAEgDAAgDIAAgfIgJgCQgIAAgEAGgAkNhlQgDgDAAgJIAAhDIAPAAIAABAQAAAFABACQABADAFAAQADAAAEgCIADAJQgFAFgKAAQgKgBgEgGgAluhnQgHgIAAgPQAAgOAIgIQAHgKAOAAQAJAAAFAEQAGAEgBAIQAAAMgNAFQgIAEgMAAQgBAHAEAEQAFAEAGAAQAIABAIgGIAEAKIgHADQgHAEgHAAQgPgBgGgIgAljiPQgEAGAAAHQAHAAAGgDQAIgCAAgHQABgGgIAAQgGAAgEAFgAm1h9QAAgPAIgJQAHgKAOABIAJABIAAgXIAPAAIAABHIABAMIgMAAIgCgGIAAAAQgGAJgKAAQgYAAAAgfgAmjiOQgEAGAAAKQAAAVANgBQAEAAAEgDQAEgDgBgDIAAgfIgJgCQgHAAgEAGgAnlhnQgHgIAAgPQAAgOAIgIQAHgKAOAAQAJAAAFAEQAGAEgBAIQABAMgNAFQgJAEgNAAQAAAHAEAEQAFAEAGAAQAIABAIgGIAEAKIgHADQgHAEgHAAQgPgBgGgIgAnaiPQgEAGAAAHQAHAAAGgDQAJgCAAgHQAAgGgIAAQgHAAgDAFgAjsh8QAAgRAIgIQAIgJAPAAQAKAAALAEIAAAuIABALIgMAAIAAgGIgBAAQgFAIgLAAQgYAAAAgdgAjeh9QAAAUAMAAQAGAAADgEQAEgCAAgFIAAgeQgEgCgFAAQgQAAAAAXgAEVhhIAAgmQAAgGgBgDQgCgEgGABQgFgBgDAEQgDAEgBAEIAAAnIgOAAIAAgxIgBgLIAMAAIACAIQAGgJAMAAQATAAAAAUIAAApgAAOhhIAAgyIgBgKIALAAIACAJQACgFAEgDQAEgCAEAAQAGAAAEACIgCAMQgFgDgEABQgFAAgDADQgDAEAAAEIAAAmgAiFhhIAAgmQAAgGgCgDQgCgEgFABQgGgBgDAEQgEAEAAAEIAAAnIgOAAIAAgxIgBgLIAMAAIABAIQAHgJAMAAQATAAAAAUIAAApgAk6hhIAAgyIgCgKIAMAAIACAJQABgFAFgDQAEgCAEAAQAFAAAFACIgDAMQgFgDgEABQgEAAgEADQgCAEgBAEIAAAmgAoGhhIgjg4IAAA4IgPAAIAAhPIAPAAIAiA3IAAg3IAOAAIAABPgAkZjHIAFgKQAEADAFAAQAHAAAAgLIAAhAIAOAAIAABAQAAAKgDAGQgFAHgLAAQgJAAgHgFgAimjkQgHgHAAgPQAAgOAIgJQAIgKAOAAQAIAAAFAEQAGAEAAAJQAAALgNAGQgJADgMABQAAAGADAEQAFAFAHAAQAIAAAHgGIAFAKIgHAEQgIADgHAAQgOAAgHgJgAibkLQgDAFAAAIQAGgBAGgCQAJgDAAgGQAAgHgHAAQgHAAgEAGgAjkjjQgGgIgBgQQABgRAIgJQAIgGAMAAQAZAAAAAeQAAARgHAJQgIAIgNAAQgMAAgHgIgAjcj9QAAAXAMAAQANAAAAgVQAAgWgNABQgMgBAAAUgAkojhQgDgEAAgIIAAhEIAPAAIAABAQgBAGACACQABADAEAAQADgBAEgCIAEAKQgGAEgJAAQgLAAgDgGgAn/jlQgHgKAAgVQAAgUAIgKQAIgKAMAAQAcAAAAAnQAAApgcAAQgOAAgHgJgAnzkaQgEAHAAAQQAAAbANAAQAGABAEgGQAEgHAAgQQAAgcgOAAQgGAAgDAGgAhPjdIAAgmQAAgGgBgEQgDgDgFAAQgFAAgDADQgEAEAAAFIAAAnIgOAAIAAgyIgBgKIAMAAIABAHQAGgJAMAAQAUAAgBAVIAAApgAlIjdIAAg8IAPAAIAAA8gAlljdIAAgmQAAgHgBgCQgCgEgGAAQgEAAgEADQgCAEAAAEIAAAoIgPAAIAAgmQAAgGgBgDQgCgEgGAAQgFAAgDADQgDAEAAAFIAAAnIgOAAIAAgyIgCgKIAMAAIACAHQAGgJALAAQAMAAAFAKQAFgKAMAAQAUAAgBAVIAAApgAo1jdIAAgLIANAAIAAgyIgPAIIgFgKIAXgPIANAAIgBAMIAAA3IANAAIAAALgAkDklQgCgCAAgEQAAgDACgDQACgCAEAAQAEAAACACQACADAAADQAAAEgCACQgCACgEABQgEgBgCgCgAlHklQgCgCAAgEQAAgDACgDQADgCAEAAQADAAADACQACADAAADQAAAEgCACQgDACgDABQgEgBgDgCg");
	this.shape_3.setTransform(69.4,67.3);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#FFFFFF").s().p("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");
	this.shape_4.setTransform(66.65,67.075);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#FFFFFF").s().p("ACiEsIAFgKQAEACAEAAQAIAAAAgKIAAhBIAOAAIAABAQAAALgDAFQgFAHgLAAQgJAAgHgEgAjwEuIAAhTQANgEALAAQAcAAAAAgQAAAPgGAJQgHAIgMAAQgHAAgGgDIAAAagAjiDjIAAAlQAFADAGAAQAHAAADgGQADgFAAgIQAAgVgQAAIgIAAgAE7EVQgCgCAAgEQAAgDACgCQADgDADAAQAEAAACADQADACAAADQAAADgDADQgCACgDAAQgEAAgDgCgAAREOQgGgHAAgPQAAgOAHgJQAIgKAOAAQAJAAAFAEQAFAFAAAIQAAAMgNAFQgIAEgNAAQAAAGAEAEQAEAFAHAAQAIAAAHgFIAFAJIgHAEQgHADgHAAQgPAAgHgJgAAcDnQgDAFAAAIQAHAAAGgDQAIgDAAgGQAAgHgHAAQgHAAgEAGgAhsEPQgHgIAAgQQAAgRAJgIQAIgHALAAQAaAAAAAeQAAARgIAJQgHAIgNAAQgMAAgHgIgAhkD1QAAAXAMAAQANAAAAgVQAAgVgNAAQgMAAAAATgAoWEVQgFgCgDgCIAEgKQAJAFAIAAQAKAAAAgHQAAgEgDgCIgIgDQgJgDgDgCQgGgFAAgIQAAgJAGgFQAHgFAJAAQANAAAJAJIgHAIQgIgGgHAAQgEAAgCABQgCACAAADQAAAEADACIAHADQAJADAEADQAGAFAAAIQAAAJgHAFQgGAFgKAAQgHAAgHgCgAEREQQgCgEAAgJIAAhBIAOAAIAAAXIAQAAIAAALIgQAAIAAAfQAAAJAIAAQAEAAAEgDIAEAKQgGAEgKAAQgMAAgEgHgAkXEQQgDgEAAgJIAAhBIAPAAIAAAXIAQAAIAAALIgQAAIAAAfQAAAJAHAAQAFAAAEgDIADAKQgGAEgJAAQgMAAgEgHgAmID6QAAgRAIgJQAIgJAPAAQAKAAALAEIAAAvIABALIgMAAIgBgGIAAAAQgGAIgLAAQgXAAAAgdgAl6D5QAAAUAMAAQAGAAADgEQADgDAAgEIAAgfQgDgBgGAAQgPAAAAAXgAD2EVIgMgVIgIACIAAATIgPAAIAAhTIAPAAIAAAiQAHgNANAAQAHAAADADQAFAEAAAIQAAANgNAIIAOAagADnDpQgFAHAAAHQAJAAAFgFQAGgEAAgGQAAgFgFAAQgFAAgFAGgACaEVIAAg8IAOAAIAAA8gACAEVIgLgVIgJACIAAATIgOAAIAAhTIAOAAIAAAiQAHgNAOAAQAGAAAEADQAEAEAAAIQAAANgNAIIAOAagABxDpQgEAHgBAHQAJAAAGgFQAFgEAAgGQAAgFgEAAQgGAAgFAGgAgOEVIAAgmQAAgGgCgDQgCgEgFAAQgFAAgEAEQgDADAAAFIAAAnIgPAAIAAgyIgBgKIAMAAIACAHQAGgJAMAAQATAAAAAVIAAApgAiNEVIAAgmQAAgNgJAAQgFAAgDAEQgEADAAAFIAAAnIgOAAIAAhTIAOAAIAAAcQAGgHAKAAQAUAAAAAVIAAApgAlFEVIAAgyIgBgKIAMAAIABAJQACgFAEgDQAEgDAFAAQAFAAAEACIgCANQgFgDgEAAQgFAAgDAEQgCADgBAFIAAAmgAmiEVIAAgmQAAgGgCgDQgCgEgFAAQgFAAgDAEQgDADAAAFIAAAnIgOAAIAAgmQAAgGgCgDQgCgEgFAAQgFAAgDAEQgDADAAAFIAAAnIgOAAIAAgyIgCgKIAMAAIACAHQAGgJALAAQAMAAAFAKQAFgKAMAAQATAAAAAVIAAApgAE8EAIgBgNQAAgHACgDQACgEAGgEIAFgFQADgDAAgEQAAgIgIAAQgFAAgJADIgCgLQAKgDAHAAQAUAAAAASQAAAHgDAGQgDADgGAFIgFAEQgCACAAADIAAAOgAC4DNQgCgCAAgDQAAgEACgCQACgCAEAAQAEAAACACQACACAAAEQAAADgCACQgCADgEAAQgEAAgCgDgACbDNQgDgCAAgDQAAgEADgCQACgCAEAAQADAAADACQACACAAAEQAAADgCACQgDADgDAAQgEAAgCgDgAHACvIAEgKQAFADAEAAQAHAAAAgLIAAhBIAOAAIAABBQAAAKgDAGQgEAHgMAAQgJAAgGgFgAA7CvIAFgKQAEADAEAAQAIAAAAgLIAAhBIAOAAIAABBQAAAKgDAGQgFAHgLAAQgJAAgHgFgAnmCvIAFgKQAEADAEAAQAIAAAAgLIAAhBIAOAAIAABBQAAAKgDAGQgFAHgLAAQgJAAgHgFgAF7CyIAAhTQANgEALAAQAcAAAAAfQAAAQgHAIQgHAJgMAAQgGAAgGgEIAAAbgAGJBnIAAAlQAFADAFAAQAHAAAEgGQACgGAAgIQAAgVgQAAIgHABgAH0CSQgGgIAAgOQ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");
	this.shape_5.setTransform(66.225,67.175);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#FFFFFF").s().p("AhyEgQgCgCgBgEQABgDACgCQACgDADAAQAFAAACADQACACAAADQAAADgCADQgDACgDAAQgEAAgCgCgAl7EgQgEgCgEgDIAFgKQAJAGAIAAQAJAAAAgIQAAgDgDgCIgHgDQgKgDgDgCQgGgFAAgIQAAgJAGgFQAHgFAJAAQANAAAJAIIgHAJQgHgGgIgBQgDABgDABQgCACAAADQAAAEADACIAHADQAKADADADQAGAEAAAJQAAAJgGAFQgHAFgJAAQgIAAgHgCgAn0EZQgGgIgBgOQABgOAHgJQAIgKANAAQAKAAAFAEQAFAEAAAJQAAAMgNAFQgJAEgMgBQAAAHADAEQAFAFAHAAQAHAAAIgGIAFAKIgHAEQgHADgIAAQgOAAgHgJgAnpDyQgEAFABAHQAHABAFgDQAJgDAAgGQAAgHgHAAQgHAAgEAGgAjhENIAAgqIAOAAIAAAnQAAAGACADQACADAFABQAFgBAEgDQAEgEgBgEIAAgoIAPAAIAAAzIABAKIgMAAIgBgHIgBAAQgGAIgLAAQgUAAAAgUgAkiENIAAgqIAPAAIAAAnQAAAGABADQADADAFABQAFgBAEgDQADgEAAgEIAAgoIAOAAIAAAzIABAKIgMAAIgBgHIgBAAQgFAIgMAAQgUAAAAgUgAlJEbQgCgEAAgJIAAhBIAOAAIAAAWIAQAAIAAAMIgQAAIAAAfQAAAJAHAAQAFgBAEgCIADAKQgFADgKAAQgMAAgEgGgAm+EbQgCgEAAgJIAAhBIAOAAIAAAWIAQAAIAAAMIgQAAIAAAfQAAAJAHAAQAFgBAEgCIADAKQgFADgKAAQgMAAgEgGgAigEgIAAgzIgCgKIANAAIABAJQACgEAEgEQAEgCAFAAQAFAAAEACIgDANQgEgDgEAAQgFAAgDAEQgCADgBAFIAAAmgAoVEgIAAgmQABgNgKAAQgEAAgEAEQgDADAAAFIAAAnIgPAAIAAhTIAPAAIAAAcQAFgHALAAQATAAAAAVIAAApgAhxELIgBgNQAAgHACgEQACgDAFgEIAFgFQADgDAAgEQAAgIgHAAQgGAAgJADIgCgLQAKgEAIABQATgBAAATQAAAHgDAFQgCAEgHAFIgFAEQgBACAAADIAAAOgAG3CcQgGgHAAgOQAAgOAHgKQAIgJAOgBQAJAAAFAFQAFAEAAAIQABAMgNAGQgJADgNAAQABAGADAFQAEAEAIAAQAHAAAIgFIAEAKIgHADQgHADgHAAQgOAAgIgJgAHDB1QgEAFAAAIQAHAAAGgDQAJgCAAgHQgBgGgGgBQgIABgDAFgABNCIQABgQAHgJQAIgKANAAIAKACIAAgXIAOAAIAABIIABALIgMAAIgBgGIAAAAQgHAJgKgBQgYAAAAgdgABfB2QgEAHABAKQAAATAMAAQAFAAADgCQAEgDAAgEIAAgfQgEgCgFAAQgIAAgEAGgAgUCdQgHgIAAgPQAAgRAJgJQAHgGALgBQAaAAAAAfQAAAQgIAJQgIAJgLgBQgNAAgGgIgAgNCEQAAAWANAAQAMAAAAgUQAAgWgMAAQgNAAAAAUgAjuCcQgGgHgBgOQAAgOAIgKQAIgJANgBQAKAAAEAFQAGAEAAAIQAAAMgNAGQgJADgMAAQAAAGADAFQAFAEAHAAQAIAAAHgFIAFAKIgHADQgIADgHAAQgOAAgHgJgAjjB1QgEAFABAIQAGAAAGgDQAJgCAAgHQAAgGgHgBQgHABgEAFgAk1CIQABgQAHgJQAIgKANAAIAKACIAAgXIAOAAIAABIIABALIgMAAIgBgGIAAAAQgHAJgKgBQgYAAAAgdgAkjB2QgEAHABAKQAAATAMAAQAFAAADgCQAEgDAAgEIAAgfQgEgCgFAAQgIAAgEAGgAmQCcQgHgHAAgOQAAgOAHgKQAJgJANgBQAJAAAFAFQAGAEAAAIQAAAMgOAGQgIADgMAAQgBAGAEAFQAFAEAGAAQAIAAAHgFIAFAKIgHADQgHADgHAAQgPAAgGgJgAmGB1QgDAFAAAIQAHAAAGgDQAIgCAAgHQABgGgIgBQgHABgEAFgAoDCcQgHgHAAgOQAAgOAIgKQAIgJAOgBQAIAAAFAFQAGAEAAAIQAAAMgNAGQgJADgMAAQAAAGADAFQAFAEAHAAQAHAAAIgFIAFAKIgIADQgGADgHAAQgPAAgHgJgAn4B1QgDAFgBAIQAIAAAFgDQAJgCAAgHQAAgGgHgBQgHABgEAFgAGNCfQgDgFAAgJIAAhBIAPAAIAAAXIAQAAIAAAMIgQAAIAAAeQAAAJAHAAQAFAAAEgCIADAJQgGAEgKAAQgMAAgDgGgAEYCdQgIgIABgPQgBgRAKgJQAHgHALAAQAPAAAHAMIgJAHQgGgHgGAAQgHAAgDAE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");
	this.shape_6.setTransform(69.3,66.1);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#FFFFFF").s().p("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");
	this.shape_7.setTransform(74.25,63.425);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f("#FFFFFF").s().p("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AAgEgDgCIgIgDQgJgCgDgDQgGgEAAgIQAAgJAGgFQAHgEAJAAQANAAAJAIIgHAJQgIgHgHAAQgEAAgCABQgCADAAADQAAADADABIAHAEQAJADAEACQAGAFAAAIQAAAJgHAFQgGAGgKgBQgHAAgHgCgACFAoQgFgCgDgCIAEgKQAJAFAIABQAJAAAAgIQAAgEgDgCIgHgDQgJgCgEgDQgGgEAAgIQAAgJAHgFQAGgEAJAAQAOAAAIAIIgHAJQgHgHgHAAQgEAAgCABQgDADAAADQAAADADABIAIAEQAJADADACQAGAFAAAIQAAAJgGAFQgGAGgKgBQgHAAgHgCgAA/ANQAAgPAHgJQAIgJAOAAIAJABIAAgXIAOAAIAABGIABANIgMAAIgBgHIAAAAQgGAIgLAAQgXAAAAgdgABQgDQgDAEAAALQAAATAMABQAFAAAEgEQADgDAAgDIAAgfIgJgBQgIAAgEAHgAgOAhQgGgHAAgOQAAgNAHgKQAIgKANABQAJAAAFADQAFAFAAAIQAAALgNAGQgIADgMAAQAAAGAEAEQADAGAHAAQAIgBAHgFIAFAJIgHAFQgHACgHAAQgOABgHgKgAgDgEQgDAEAAAHQAGAAAGgCQAIgDAAgFQAAgIgHAAQgHAAgDAHgAjxANQAAgPAHgJQAIgJAOAAIAJABIAAgXIAOAAIAABGIABANIgMAAIgBgHIAAAAQgGAIgLAAQgXAAAAgdgAjggDQgDAEAAALQAAATAMABQAFAAAEgEQADgDAAgDIAAgfIgJgBQgIAAgEAHgAGIAVIAAgoIAOAAIAAAlQAAAHACACQACAEAGAAQAFAAADgEQAEgDAAgFIAAgmIAOAAIAAAyIABAKIgMAAIgBgIIgBAAQgGAJgLAAQgUAAAAgVgADqAVIAAgoIAOAAIAAAlQAAAHACACQACAEAGAAQAFAAADgEQAEgDAAgFIAAgmIAOAAIAAAyIABAKIgMAAIgBgIIgBAAQgGAJgLAAQgUAAAAgVgAC4AiQgHgIAAgQQAAgPAJgIQAHgIALABQAPAAAIALIgKAHQgGgHgGAAQgHAAgDAFQgEAEAAAKQAAAVAPAAQAHAAAHgGIAFAKQgIAHgMAAQgOAAgHgIgAldANQAAgPAIgJQAIgKAPABQALAAALADIAAAuIABAMIgNAAIAAgHIgBAAQgFAIgLAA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LIAAg7IAPAAIAAA0IgBAMQgBAIgFAGQgGAEgKAAQgMAAgIgGgAI3jQIAAglQAAgHgCgDQgCgEgFAAQgFAAgEAEQgDAEAAAFIAAAmIgPAAIAAgxIgBgLIAMAAIACAHQAGgIAMgBQATAAAAAVIAAApgABjjQIAAgmQAAgNgJAAQgFAAgEAEQgDAEAAAEIAAAnIgPAAIAAhTIAPAAIAAAcQAGgGAKgBQATAAAAAWIAAAogAg1jQIAAglQAAgHgCgDQgCgEgFAAQgFAAgEAEQgDAEAAAFIAAAmIgPAAIAAgxIgBgLIAMAAIACAHQAGgIAMgBQATAAAAAVIAAApgAiPjQIAAglQAAgHgBgDQgCgEgGAAQgFAAgDAEQgEAEAAAFIAAAmIgOAAIAAgxIgBgLIAMAAIABAHQAHgIAMgBQATAAAAAVIAAApgAkUjQIAAgyIgCgKIAMAAIACAJQACgFAEgDQAEgCAEgBQAGAAAEACIgDANQgEgCgEAAQgFAAgDADQgDAEAAAFIAAAlgAmpjQIAAglQAAgHgBgDQgCgEgGAAQgFAAgDAEQgEAEAAAFIAAAmIgOAAIAAgxIgBgLIAMAAIABAHQAHgIAMgBQATAAAAAVIAAApg");
	this.shape_8.setTransform(69.875,65.95);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape}]}).to({state:[{t:this.shape_1}]},1).to({state:[{t:this.shape_2}]},1).to({state:[{t:this.shape_3}]},1).to({state:[{t:this.shape_4}]},1).to({state:[{t:this.shape_5}]},1).to({state:[{t:this.shape_6}]},1).to({state:[{t:this.shape_7}]},1).to({state:[{t:this.shape_8}]},1).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(10.5,36.6,126.30000000000001,61.49999999999999);


(lib.purple_arrow = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#8891F3").s().p("Ah9hNIgBAAIAAg1ID9AAIj8EFg");
	this.shape.setTransform(12.7,13.1);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.purple_arrow, new cjs.Rectangle(0,0,25.4,26.2), null);


(lib.grass4 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#69D87C").s().p("Ag/BGQAigzAHg/QAfA1gPA8QAVgGAUhBIAQhDQARAhgEA4QgEAcgFAWg");
	this.shape.setTransform(-0.0029,-7);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-6.4,-14,12.9,14);


(lib.grass3 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#5EC26F").s().p("AgEBGQAWgDAVhFIAQhDQARAhgFA4QgDAcgGAWgAhDBGQAigzAHg/QAfA1gPA9g");
	this.shape.setTransform(0.2221,-7);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-6.6,-14,13.7,14);


(lib.grass2 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#5EC26F").s().p("AARBGQAXgDAVhFIAQhDQARAhgFA4QgDAcgGAWgAARBGIgvAAQAUgBAbhSQAQAqgQApgAhZBGQAjgzAHg/QAgA1gQA9g");
	this.shape.setTransform(-0.0029,-7);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-9,-14,18,14);


(lib.grass1 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#69D87C").s().p("AARBGIgvAAQAUgBAbhSQAQAqgQApQAXgDAVhFIAQhDQARAhgFA4QgDAcgGAWgAhZBGQAjgzAHg/QAgA1gQA9g");
	this.shape.setTransform(-0.0029,-7);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-9,-14,18,14);


(lib.deer = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Laag_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#CD9776").s().p("AguAnQAKgWARgXQAggwAegKQALAcgTAqQgTArgcAQQgQgRgSgJg");
	this.shape.setTransform(-5.1972,-84.2693,0.4778,0.4778);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#5D5444").s().p("AghAmQgrgUgXgoQgEgHACgIQACgIAHgEQAHgFAIACQAIADAEAHQAcAvA8AHQAeADAZgGQAIgCAHAEQAHAEACAIQADAIgFAHQgEAIgIACQgXAFgXAAQgqAAghgPg");
	this.shape_1.setTransform(-27.1624,-99.0765,0.4777,0.4777);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#5D5444").s().p("AAfBtQgIAAgHgGIgBgBQgygxgMg1QgMgzAdgvQAEgHAIgCQAJgCAGAEQAGAFACAIQACAIgEAHQgZApAUAtQAMAhAhAeQAIAIAAAHQABAJgFAGQgFAHgIAAg");
	this.shape_2.setTransform(-21.2527,-100.0916,0.4777,0.4777);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#5D5444").s().p("ACqEUQgIgCgFgHQgFgGACgJQAHgpgIgwQgQhghLg6QgmgdhBgpQhLgwgbgdQgsgvgJhEQgBgIAFgHQAFgGAIgBQAIgBAHAFQAGAFABAIQAIA4AlAmQAXAYBGAtQBAAoApAhQBYBDATBwQAJA4gJAvQgBAHgGAFQgFAEgHAAg");
	this.shape_3.setTransform(-21.7887,-94.4202,0.4777,0.4777);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#5D5444").s().p("AhCAlIgNgDQgIgDgEgHQgEgHADgIQACgIAIgDQAHgEAIACIAqAEQAvgDAogfQAGgGAJACQAIABAFAGQAFAHgBAIQgBAIgHAFQg3AqhCAAQgQAAgPgCg");
	this.shape_4.setTransform(2.7552,-95.6693,0.4776,0.4776);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#5D5444").s().p("AAFBPQgMgLgLgXQgXgtAFhAQABgIAGgFQAHgGAIABQAIABAGAGQAEAGgBAJQgDAyAOAhQAIARAJAIQAGAFABAIQABAIgGAHQgGAHgJAAQgGAAgHgEg");
	this.shape_5.setTransform(0.6074,-100.3189,0.4776,0.4776);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#5D5444").s().p("AgdBVQgGgFgCgIQgBgIAFgHQAMgRAJgXQARgtgLggQgDgIADgIQADgHAHgDQAIgDAIADQAHADADAIQASAugWA5QgLAegQAWQgFAJgLAAQgGAAgGgEg");
	this.shape_6.setTransform(-7.185,-94.1306,0.4776,0.4776);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#5D5444").s().p("AiPEiQgHAAgGgEQgGgFgBgIQgMhKAahFQAjhbBbgYQBdgXAlhnQAOgnAEgtQADgogGgeQgBgJAEgGQAFgHAIgCQAJgBAGAEQAHAFACAIQAQBXgiBcQgtB3hvAdQhVAVgWBgQgHAfABAjIACAeQABAIgFAHQgEAHgJABg");
	this.shape_7.setTransform(-3.1342,-95.0856,0.4776,0.4776);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f("#505050").s().p("AgeAfQgMgNAAgSQAAgRAMgMQANgNARAAQASAAAMANQANAMAAARQAAASgNANQgMAMgSAAQgRAAgNgMg");
	this.shape_8.setTransform(-11.7438,-69.7429,0.4778,0.4778);

	this.shape_9 = new cjs.Shape();
	this.shape_9.graphics.f("#A77960").s().p("AAAAUQgTAAAAgUQAAgTATAAIABAAQATAAAAATQAAAUgTAAg");
	this.shape_9.setTransform(-7.6824,-75.6943,0.4778,0.4778);

	this.shape_10 = new cjs.Shape();
	this.shape_10.graphics.f("#A77960").s().p("AAAAUQgTAAAAgUQAAgTATAAIABAAQATAAAAATQAAAUgTAAg");
	this.shape_10.setTransform(-15.9324,-75.6943,0.4778,0.4778);

	this.shape_11 = new cjs.Shape();
	this.shape_11.graphics.f("#A77960").s().p("AAACQQgSgCgKgHQgMgIAGgKQAQgYgBg0QgCg5gZgYQgagZgrABQgrACgFAhQADgdAXgcQAug6BmABQBmACAjBOQASAngDAmQgFg0gngQQgmgPgmAdQgbAWgBA0QAAAuARAlQANAbgkAAIgJAAg");
	this.shape_11.setTransform(-11.7119,-76.3085,0.4778,0.4778);

	this.shape_12 = new cjs.Shape();
	this.shape_12.graphics.f("#A77960").s().p("AiHC0Qi1gJg4hZQgkg3gCiWQgBgTADgNIAEgaQgCA7AQAfQANAXAaAWQA4AtA9gCQAcAAAsgKQAsgLAZgLQA1gaBHgTQBFgTAhAAQArAAAuAKQA7ANAQAXQAQgcAEghQADgggKgfQAYgJAbAOQAaANAKAVQAJATADARQADAQgBAWQgHBYhNgJQALACAQAkQANAeACARQADAaiZAeQiGAaiLAAQgoAAgpgCg");
	this.shape_12.setTransform(11.9994,-47.8889,0.4778,0.4778);

	this.shape_13 = new cjs.Shape();
	this.shape_13.graphics.f("#C99376").s().p("AibHJQABgjgBg9IgEhgIgChNQAAgVgCggIgBgiQgigZgTgmQgUglgDgtQgCgeADgrIAFhKQACghgKguQgJgogMgdQgUgtAVgjQAWgmA4gBQA4gBAVApQASAjgRAuQgNAjgIA/IgHA4IgBASQgBAfAJARQAGAMAOALQAeAYAggBQEUAAASAKQAFADAGALIAEAIQAKATgBAOQAAAPgNAWQgVAjgqAYIgWAtQgNAagDALIgJArIgEAZIgEAaQgDANgCBIQgCBLACAeIgQAAIgRABQgIg5gBhKQAAgkADhfIAAgtIAAgRQgnAMgyAAQgtABgsgKIgRA6QgOA0gBAGQgHBWADB1IgUADIgIABQgHAAgEgCg");
	this.shape_13.setTransform(4.9491,-41.653,0.9079,0.9079);

	this.shape_14 = new cjs.Shape();
	this.shape_14.graphics.f("#A77960").s().p("AAHGjQAQg5AQhlQAJg6ACgaQAFgvgDglQgDgvgagyQggg5gPggIhxjiIC3hoQAKAKABARQAAALgFAUQgSBcAQBdQASBfA0BMQALARAEAIQAGATgGAoIgmDZQgOBWABAnQgRAFgVABIgKABQgTAAgKgFg");
	this.shape_14.setTransform(22.9954,-20.3983,0.4778,0.4778);

	this.shape_15 = new cjs.Shape();
	this.shape_15.graphics.f("#A77960").s().p("AhuA5QgpiiAKgfQAKgiBggyQBNgnAYgFIA2ApQAuArgsAHQhmARgoArQgUAWAAATIAFBuQAPB9AtBAQAHAKgtAPIgwANQgCgUgvi8g");
	this.shape_15.setTransform(-17.7226,-25.7215,0.4778,0.4778);

	this.shape_16 = new cjs.Shape();
	this.shape_16.graphics.f("#A77960").s().p("AhVBPQgCgMAFgQIAFgNQAKggAZggQAwhCBMgJIADAaQADAfgEAcQgNBZhKAVQgbAIgSAAQggAAgFgXg");
	this.shape_16.setTransform(-4.9076,-84.9765,0.4778,0.4778);

	this.shape_17 = new cjs.Shape();
	this.shape_17.graphics.f("#CD9776").s().p("AgjAEQgPgrAMgaQAdAMAdAxQAPAZAJAWQgSAIgSAPQgbgQgQgug");
	this.shape_17.setTransform(-18.0212,-84.4605,0.4778,0.4778);

	this.shape_18 = new cjs.Shape();
	this.shape_18.graphics.f("#A77960").s().p("AgBBfQhJgagHhZQgCgdAFgfIAFgZQBJAOAuBFQAXAiAHAgIAFAOQADAQgDALQgGAVgbAAQgTAAgegLg");
	this.shape_18.setTransform(-18.301,-85.1618,0.4778,0.4778);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_18},{t:this.shape_17},{t:this.shape_16},{t:this.shape_15},{t:this.shape_14},{t:this.shape_13},{t:this.shape_12},{t:this.shape_11},{t:this.shape_10},{t:this.shape_9},{t:this.shape_8},{t:this.shape_7},{t:this.shape_6},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-32.1,-108.9,63.8,108.9);


(lib.sun_outer = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(246,196,67,0.2)").s().p("AmCKwQjwiChVlTQhrmhDEj9QCZjFFDhSQE3hPDfB5QDvCCBWFUQBjGCinD6QiXDhlaBYQh7AfhrAAQioAAiIhKg");
	this.shape.setTransform(-0.0257,0.0172);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-75,-76.2,150,152.5);


(lib.sun_midle = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(246,196,67,0.2)").s().p("Aj8IOQjnhihRi1QhYjCBpj6QCDk3DxhBQC7gzDwBlQDoBhBSC1QBXDChqD7Qh5EfjdBNQhPAbhXAAQiGAAidhBg");
	this.shape.setTransform(-0.0227,-0.02);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-60.5,-59.1,121,118.2);


(lib.sun_inner = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#F6C443").s().p("AkgEhQh3h4AAipQAAinB3h5QB5h3CnAAQCpAAB4B3QB3B4AACoQAACph3B4Qh4B3ipAAQioAAh4h3g");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-40.8,-40.8,81.6,81.6);


(lib.logo_unive = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FF5A5F").s().p("AAMB8QhCAAgfgiQgWgVgFgjQgDgOAAgPQAAgNADgMQABgLAFgLQAIgXASgSQAmgoBBAAQAsAAAYASQAZATAAAjQAAAWgLARQgJAOgSAJQghARg7AAIgHAAIABAGQADAPAMAIQALAHAVAAQAiAAAfgQIAXA1QgwAXg1AAIgCAAgAARhCQgQAAgKAMQgNAMABAXIAAAFIAFAAQAbAAAOgJQANgIAAgPIAAgCQgBgIgGgFQgFgFgIAAIgBAAg");
	this.shape.setTransform(104.4,23.1755);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#07BE54").s().p("AoNCeQgQgSgBgnIAAhpQAAgIgDgDQgCgDgHgBIgLgBIAAgoIBgAAIAACSQABARAFAJQAGAJAPAAQAPAAAKgLQAJgKAAgSIAAhVQgBgIgCgEQgDgDgHgBIgIgBIAAgoIBdAAIAACvQAAAJACADQADADAGACIALABIAAAmIhYAAIAAgeIgFAAIgBABQgJARgRAJQgRAJgWAAQgjAAgRgTgAC9CrIhBi3QgDgHgIAAIgMgBIAAgoIB6AAIAAAoIgKABQgHABgDAEQgCAFACAGIAfBmIAEAAIAjhsIAAgCQAAgHgHgCIgKAAIAAgoIBnAAIAAAoIgKABQgHABgEADQgDADgDAHIg8CwgAgBCrIAAiuQAAgIgCgEQgEgDgGgBIgPgBIAAgoIBjAAIAACwQAAAIADADQADAEAHABIAIABIAAAmgAiLCrIAAiTQAAgRgGgHQgFgKgPAAQgQAAgJAKQgKAKAAASIAABYQAAAIADADQAEAEAHABIAJABIAAAmIhfAAIAAiuQAAgIgCgEQgDgDgGgBIgLgBIAAgoIBYAAIAAAeIAGAAIAAgBQAJgRARgJQASgJAWAAQAjAAAQATQARASAAAmIAABsQAAAHADAEQADADAGABIALABIAAAmgAHyiaQAXgWAtAAQAABXhXAAQgGgrAZgWg");
	this.shape_1.setTransform(56.6,17.725);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.logo_unive, new cjs.Rectangle(0,0,116,35.6), null);


(lib.logo_extra = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FF5A5F").s().p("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");
	this.shape.setTransform(58,4.9);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.logo_extra, new cjs.Rectangle(0,0,116,9.8), null);


(lib.h = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.instance = new lib.num();
	this.instance.setTransform(157,76,0.3797,0.3797);

	this.instance_1 = new lib.hand();
	this.instance_1.setTransform(0,0,0.5,0.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_1},{t:this.instance}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.h, new cjs.Rectangle(0,0,244.5,400), null);


(lib.ClipGroup = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_3
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#949BFF").s().p("AgBFoQgcgJglgYQgbgRgSgFQgcgKgtAAIgeAAIAAmKQBqgYAsg+QAYghAOhKQAJgpAJgPQAOgbAfAAQA6ADAKBhQAGA3gLBxIDSAAQAxAAAWAZQAaAcgFAyQgMCegEAgQgKBPgXAmQgZApg2ARQgzAPhmAAQhLAAgvgQgAmSF4IAAnjICGAAIAAHjg");
	this.shape.setTransform(40.3088,37.625);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.ClipGroup, new cjs.Rectangle(0,0,80.6,75.3), null);


(lib.extra = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.rf(["#FFFFFF","rgba(255,255,255,0.2)"],[0.106,1],-207,-215.4,0,-207,-215.4,626.3).s().p("Egj6Aj6Qu3u3AA1DQAA1BO3u5QO5u3VBAAQVDAAO3O3QO4O5AAVBQAAVDu4O3Qu3O41DAAQ1BAAu5u4g");
	this.shape.setTransform(325,325);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.extra, new cjs.Rectangle(0,0,650,650), null);


(lib.empty = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,0,0);


(lib.ctacopy = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FFFFFF").s().p("AgZAoIAAhOIAMAAIADAHIAAAAQAGgIAIAAQAKAAAGAIQAGAHAAANQAAAJgDAGQgDAGgEADQgGAEgGAAQgIAAgGgHIAAAAIAAAIIAAAWgAgHgYQgDAEAAAIIAAABQAAAJADADQADAEAEAAQAKAAAAgQQAAgIgCgEQgDgEgFAAQgEAAgDADg");
	this.shape.setTransform(83.1,11.125);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#FFFFFF").s().p("AgYAoIAAhOIALAAIADAHIAAAAQAGgIAIAAQAKAAAGAIQAGAHAAANQAAAJgDAGQgDAGgEADQgGAEgGAAQgIAAgGgHIAAAAIAAAIIAAAWgAgHgYQgDAEAAAIIAAABQAAAJADADQADAEAEAAQAKAAAAgQQAAgIgCgEQgDgEgFAAQgEAAgDADg");
	this.shape_1.setTransform(76.8,11.125);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#FFFFFF").s().p("AgTAYQgEgFAAgIQAAgJAGgDQAGgEALAAIAKgBIAAgCQAAgIgJAAQgFAAgKAEIgEgLQAJgEALAAQALAAAGAEQAFAFAAAKIAAAjIgKAAIgDgHIAAAAQgEAFgEABQgDACgGAAQgJAAgEgEgAAEACQgFAAgEACQgDADAAAEQAAAGAHAAQAEAAADgDQAEgDAAgFIAAgEg");
	this.shape_2.setTransform(70.3,9.975);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#FFFFFF").s().p("AgRAVQgHgHAAgOQAAgMAHgIQAGgHAMAAQALAAAHAGQAGAHAAALIAAAHIgiAAQAAAGAEAEQADADAFAAIAKgBIAJgDIAAALIgIADIgLABQgMAAgIgHgAALgFQAAgGgDgDQgDgDgEAAQgEAAgDADQgCADgBAGIAUAAIAAAAg");
	this.shape_3.setTransform(61.975,9.975);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#FFFFFF").s().p("AgTAfQgGgIABgNQgBgMAGgHQAFgIALAAQAJAAAFAIIABAAIgBgLIAAgRIAOAAIAABKIgLAAIgDgHIAAAAQgGAJgJgBQgJAAgGgHgAgGgBQgEAEAAAHQAAAJAEADQACAFAEAAQAGAAACgDQAEgEAAgIIAAgCQAAgJgDgCQgDgEgGAAQgEAAgCAEg");
	this.shape_4.setTransform(55.7,8.95);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#FFFFFF").s().p("AgTAfQgFgIgBgNQABgMAFgHQAGgIAKAAQAJAAAFAIIAAAAIgBgLIAAgRIAQAAIAABKIgMAAIgDgHIgBAAQgEAJgKgBQgJAAgGgHgAgHgBQgCAEAAAHQAAAJACADQADAFAEAAQAGAAADgDQACgEAAgIIAAgCQAAgJgCgCQgDgEgGAAQgEAAgDAEg");
	this.shape_5.setTransform(46.85,8.95);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#FFFFFF").s().p("AgTAYQgEgFgBgIQABgJAGgDQAGgEALAAIAKgBIAAgCQAAgIgJAAQgFAAgKAEIgEgLQAJgEALAAQAKAAAHAEQAFAFAAAKIAAAjIgKAAIgDgHIAAAAQgEAFgEABQgDACgGAAQgJAAgEgEgAAEACQgGAAgDACQgDADAAAEQAAAGAHAAQAEAAADgDQAEgDAAgFIAAgEg");
	this.shape_6.setTransform(40.7,9.975);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#FFFFFF").s().p("AgNAZQgGgEgDgGQgEgHAAgIQAAgNAHgHQAIgHALAAQAIAAAGADQAGADADAHQADAGAAAIQABANgIAIQgGAHgNAAQgHAAgGgDgAgIgLQgCAEAAAHQAAAIACAEQADAEAFAAQAGAAACgEQADgEAAgIQAAgHgDgEQgCgEgGAAQgFAAgDAEg");
	this.shape_7.setTransform(34.8,9.975);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f("#FFFFFF").s().p("AgGAmIAAhLIANAAIAABLg");
	this.shape_8.setTransform(30.175,8.9);

	this.shape_9 = new cjs.Shape();
	this.shape_9.graphics.f("#FFFFFF").s().p("AALAcIAAgfQgBgGgCgDQgCgDgEAAQgGAAgCAEQgDAEAAAJIAAAaIgPAAIAAg2IALAAIACAHIABAAQACgEAFgCQADgCAGAAQAKAAAEAFQAFAFAAAKIAAAjg");
	this.shape_9.setTransform(25.4,9.925);

	this.shape_10 = new cjs.Shape();
	this.shape_10.graphics.f("#FFFFFF").s().p("AAKAbIgEgTIgGgXIAAAAIgJAqIgQAAIgQg1IAPAAIAGAYIADARIABAAIABgMIABgDIAHgaIAPAAIAHAaIAAACIABAEIABAFIAAAEIABAAIABgKIACgHIAGgYIAPAAIgQA1g");
	this.shape_10.setTransform(17.825,9.975);

	this.shape_11 = new cjs.Shape();
	this.shape_11.graphics.f("#FFFFFF").s().p("AgNAZQgGgEgDgGQgEgHAAgIQAAgNAIgHQAHgHALAAQAIAAAGADQAGADADAHQADAGAAAIQABANgIAIQgGAHgNAAQgHAAgGgDgAgIgLQgCAEAAAHQAAAIACAEQADAEAFAAQAGAAACgEQADgEAAgIQAAgHgDgEQgCgEgGAAQgFAAgDAEg");
	this.shape_11.setTransform(10.5,9.975);

	this.shape_12 = new cjs.Shape();
	this.shape_12.graphics.f("#FFFFFF").s().p("AgdAkIAAhHIAXAAQAQAAAKAKQAKAJAAAQQAAARgLAJQgJAKgTAAgAgNAXIAGAAQAVAAAAgXQAAgWgTAAIgIAAg");
	this.shape_12.setTransform(3.85,9.125);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_12},{t:this.shape_11},{t:this.shape_10},{t:this.shape_9},{t:this.shape_8},{t:this.shape_7},{t:this.shape_6},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.ctacopy, new cjs.Rectangle(-2,0,90.3,17.7), null);


(lib.cta_arrow = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#505050").s().p("AAGAqIgBgDIAAgTQg4gGgDgCQgHgEAAgIQAAgIAHgEIA7gHIAAgUQAAgFAFAAIADABQAaASAVAWQADADgDADQgWAYgZARIgDABQgBAAAAAAQgBgBAAAAQgBAAAAgBQgBAAAAgBg");
	this.shape.setTransform(6.1625,4.4731);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.cta_arrow, new cjs.Rectangle(0,0,12.3,9), null);


(lib.cover2 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FFFFFF").s().p("EgXbAu4MAAAhdvMAu3AAAMAAABdvg");
	this.shape.setTransform(150,300);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.cover2, new cjs.Rectangle(0,0,300,600), null);


(lib.cover = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.4)").s().p("EgXbAu4MAAAhdvMAu3AAAMAAABdvg");
	this.shape.setTransform(150,300);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.cover, new cjs.Rectangle(0,0,300,600), null);


(lib.nul = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,0,0);


(lib.cloud = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FFFFFF").s().p("AiQFbQhXgOgzhHQg1AKgygUQgygUgggsQgvg/AMhNQAMhMA+gvQgKg8Acg3QAjhHBLgZQBLgZBHAjQAYgXAZgOQBcg2BnAbQBnAbA3BcQAfgMAjAAQBQAAA4A4QA4A5gBBPQAAA0gbAtQgbAugvAZQgEBNgwA4Qg7BGhcAIQhbAHhGg7QgMANgPALQg3AohCAAQgSAAgSgDg");
	this.shape.setTransform(50.5612,35.0274);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.cloud, new cjs.Rectangle(0,0,101.1,70.1), null);


(lib.wheel = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#505050").s().p("AggCCQgWAAgOgPQgQgPABgVIAAidQgBgVAQgPQAOgPAWAAIBCAAQAVAAAOAPQAQAPAAAVIAACdQAAAVgQAPQgOAPgVAAg");
	this.shape.setTransform(0,-0.025);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-8.4,-13,16.9,26);


(lib.shad3 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#000000").s().p("AmGBeQhdAAiHgRQjJgbAAgvIAAhgIR4AAQB5AACDAdQB6AbBGAlQBJAngfAaQgiAdihAAg");
	this.shape.setTransform(81.9994,9.425);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,164,18.9);


(lib.shad2 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#000000").s().p("AnmBKQgvAAhZgYQhxgeAAgkIAAg5IQCAAQBtAAB2AXQBtAVA/AdQBBAegbAVQgeAXiRAAg");
	this.shape.setTransform(73.6212,7.4);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,147.3,14.8);


(lib.shad1 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#000000").s().p("AlnAzQk1ggAAgnIAAgeIOkAAQBjAABrAQQBkAPA5ATQA7AVgYAOQgcAQiEAAg");
	this.shape.setTransform(66.9094,5.125);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,133.8,10.3);


(lib.redglow = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.rf(["#FF0006","rgba(255,0,0,0)"],[0,1],0,0,0,0,0,73.1).s().p("ArxLyIAA3jIXjAAIAAXjg");
	this.shape.setTransform(75.475,75.425);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0.1,0,150.8,150.9);


(lib.head = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#B56E15").s().p("AgdBVQgOgMgLgSIg1gmIAAgHQAAg5AlgcQAegWArAAQAoAAAaAQQAnAZAAA9QAAAMgBALIAAAAIgBAAIgsAZQgKAUgPAMQgQANgTAAQgPAAgQgNg");
	this.shape.setTransform(0.025,-4.375);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#F9CB9E").s().p("AglBdIABgBIAAgaQhHgQAAhXQAAgfAigUQAegSArgBQAsgCAeAPQAiASAAAhQAAAtgUAdQgUAagkAJIAAAZIABACIgiAPg");
	this.shape_1.setTransform(0.025,0.4636);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-10.8,-14.2,21.700000000000003,25.5);


(lib.car_parts = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FF5A5F").s().p("AAQBNQgigGgdgaQgegagGgfQgHggAUgSQAVgTAjAFQAiAGAdAaQAdAaAHAfQAGAggUATQgQAOgZAAIgOgBg");
	this.shape.setTransform(48.7605,-8.7,1,1,0,0,180);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#FF5A5F").s().p("AAQBNQgigGgdgaQgegagGgfQgHggAUgSQAVgTAjAFQAiAGAdAaQAdAaAHAfQAGAggUATQgQAOgZAAIgOgBg");
	this.shape_1.setTransform(-48.7605,-8.7);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f().s("#828282").ss(0.9).p("ACaAsIkzAAQgIAAgGgGQgFgFAAgIIAAgxQAAgIAFgGQAGgGAIAAIEzAAQAIAAAFAGQAGAGAAAIIAAAxQAAAIgGAFQgFAGgIAAg");
	this.shape_2.setTransform(0.1,12.1);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#FBD587").s().p("AiYAtQgJAAgGgHQgFgFAAgIIAAgxQAAgIAFgFQAGgHAJABIEyAAQAHgBAGAHQAGAFAAAIIAAAxQAAAIgGAFQgGAHgHAAg");
	this.shape_3.setTransform(0.1,12.1);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#FFFFFF").s().p("AGhA/QgUgSAGggQAHgfAdgaQAdgbAjgFQAkgFAUASQATATgGAgQgHAfgdAaQgdAagjAGIgPABQgYAAgQgPgAnXBNQgjgGgdgaQgdgagHgfQgGggATgTQAUgSAkAFQAjAFAdAbQAdAaAHAfQAGAggUASQgQAPgYAAIgPgBg");
	this.shape_4.setTransform(0,-4.3763);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-57.3,-16.5,114.69999999999999,34.1);


(lib.car_orange = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#D47C4A").s().p("AhWByQjPgCiagTQhmgNgvhhQgPgfgIgkIgFgdQA/AkA0AUQBJAdBQAJQCcATDYAAQDKAACHgQQBtgNBcgrQAugWAZgTQgNB9hUA1QgqAbgnABQkBAVjlAAIgvAAg");
	this.shape.setTransform(0.225,31.1868);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#FF965A").s().p("AiKGkQiPgDibgJQhIgHgpglQg5gygShwQgci2B7g+QA+izAfhdQALgcAdgVQAbgVAegFQCGgZCOgFIAcgBQBKgBAUACQCMAECNAaQAeAFAbAVQAdAVALAcIBeEQQB6A+gcC2QgSBwg4AyQgqAlhIAHQjBAKigADIAAABgAHCg5QgUhHgZhGIgYg/IgKgcQgHgQgKgJQgQgPgggFQh3gRh4gEIhWgBQiOABiQAVQghAFgPAPQgKAJgHAQIgKAcIgYA/QgZBGgUBHICLgFQCogFCOgCIAAABIABAAIAAgBIA9ABQDMADC4AIIAAAAg");
	this.shape_1.setTransform(0.2259,-0.4167);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#D47C4A").s().p("AH8AzQgJAAgHgHQgHgHAAgJQAAgdAWgVQAVgWAeAAIA2AAQAKAAAGAHQAHAHAAAKIAAAwQAAAJgHAHQgGAHgKAAgAplAsQgJAAgGgGQgGgGAAgJIAAg0QAAgJAGgGQAGgGAJAAIA2AAQAfAAAWAVQAWAWAAAeQAAAJgGAGQgHAGgIAAg");
	this.shape_2.setTransform(-0.025,-9.525);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-63.5,-42.6,127,85.2);


(lib.car_green = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#0D4624").s().p("AhWByQjPgCiagTQhmgNgvhhQgPgfgIgkIgFgdQA/AkA0AUQBJAdBQAJQCcATDYAAQDKAACHgQQBtgNBcgrQAugWAZgTQgNB9hUA1QgqAbgnABQkBAVjlAAIgvAAg");
	this.shape.setTransform(0.225,31.1868);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#125C30").s().p("AiKGkQiPgDibgJQhIgHgpglQg5gygShwQgci2B7g+QA+izAfhdQALgcAdgVQAbgVAegFQCGgZCOgFIAcgBQBKgBAUACQCMAECNAaQAeAFAbAVQAdAVALAcIBeEQQB6A+gcC2QgSBwg4AyQgqAlhIAHQjBAKigADIAAABgAHCg5QgUhHgZhGIgYg/IgKgcQgHgQgKgJQgQgPgggFQh3gRh4gEIhWgBQiOABiQAVQghAFgPAPQgKAJgHAQIgKAcIgYA/QgZBGgUBHICLgFQCogFCOgCIAAABIABAAIAAgBIA9ABQDMADC4AIIAAAAg");
	this.shape_1.setTransform(0.2259,-0.4167);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#0D4624").s().p("AH8AzQgJAAgHgHQgHgHAAgJQAAgdAWgVQAVgWAeAAIA2AAQAKAAAGAHQAHAHAAAKIAAAwQAAAJgHAHQgGAHgKAAgAplAsQgJAAgGgGQgGgGAAgJIAAg0QAAgJAGgGQAGgGAJAAIA2AAQAfAAAWAVQAWAWAAAeQAAAJgGAGQgHAGgIAAg");
	this.shape_2.setTransform(-0.025,-9.525);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-63.5,-42.6,127,85.2);


(lib.car_blue = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#7B81D4").s().p("AhWByQjPgCiagTQhmgNgvhhQgPgfgIgkIgFgdQA/AkA0AUQBJAdBQAJQCcATDYAAQDKAACHgQQBtgNBcgrQAugWAZgTQgNB9hUA1QgqAbgnABQkBAVjlAAIgvAAg");
	this.shape.setTransform(0.225,31.1868);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#949BFF").s().p("AiKGkQiPgDibgJQhIgHgpglQg5gygShwQgci2B7g+QA+izAfhdQALgcAdgVQAbgVAegFQCGgZCOgFIAcgBQBKgBAUACQCMAECNAaQAeAFAbAVQAdAVALAcIBeEQQB6A+gcC2QgSBwg4AyQgqAlhIAHQjBAKigADIAAABgAHCg5QgUhHgZhGIgYg/IgKgcQgHgQgKgJQgQgPgggFQh3gRh4gEIhWgBQiOABiQAVQghAFgPAPQgKAJgHAQIgKAcIgYA/QgZBGgUBHICLgFQCogFCOgCIAAABIABAAIAAgBIA9ABQDMADC4AIIAAAAg");
	this.shape_1.setTransform(0.2259,-0.4167);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#7B81D4").s().p("AH8AzQgJAAgHgHQgHgHAAgJQAAgdAWgVQAVgWAeAAIA2AAQAKAAAGAHQAHAHAAAKIAAAwQAAAJgHAHQgGAHgKAAgAplAsQgJAAgGgGQgGgGAAgJIAAg0QAAgJAGgGQAGgGAJAAIA2AAQAfAAAWAVQAWAWAAAeQAAAJgGAGQgHAGgIAAg");
	this.shape_2.setTransform(-0.025,-9.525);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-63.5,-42.6,127,85.2);


(lib.bubble = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	this.isSingleFrame = false;
	// timeline functions:
	this.frame_0 = function() {
		if(this.isSingleFrame) {
			return;
		}
		if(this.totalFrames == 1) {
			this.isSingleFrame = true;
		}
		this.txt.textBaseline = "alphabetic";
		this.txt.y += 15;
		this.txt.font = "22px bree";
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(1));

	// Layer_1
	this.txt = new cjs.Text("0", "22px 'Helvetica'", "#16DE70");
	this.txt.name = "txt";
	this.txt.textAlign = "center";
	this.txt.lineHeight = 22;
	this.txt.lineWidth = 35;
	this.txt.parent = this;
	this.txt.setTransform(-0.15,-8.4);

	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FFFFFF").s().p("AgMDdQhygBg5hAQgug0gChQQgBheApg+QA7hZCIABQCKABA1BNQAjA0ABBlQACBUg9A7QhDBDhyAAIgDAAg");
	this.shape.setTransform(0.0006,0.0252);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape},{t:this.txt}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.bubble, new cjs.Rectangle(-23.1,-22.1,46.3,48.5), null);


(lib.arrow = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#E6F4EB").s().p("AAAC1QgygggsgnQgwgqgYgYQgYgYgFgHQgGgFAAgHQgBgGAFgGIACgCIAdgfQAagbAtgmQApgkA0giQAFgGAJABQAJAAAFAGQAGAHAAAIIAABRQB4AUAUAKQAPAIAIAOQAIAOgBAQQABAQgIAOQgIAOgPAHQgSALh6ATIAABSQAAANgLAGQgFADgFAAQgGAAgFgEg");
	this.shape.setTransform(20.2222,18.5237);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.arrow, new cjs.Rectangle(0,0,40.5,37.1), null);


(lib.unibol = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// msk (mask)
	var mask = new cjs.Shape();
	mask._off = true;
	mask.graphics.p("Ege9A7lQs1k2pmpCQptpHlPsQQlbsuAAusQAAugGZr9QF+rLLEoFQKjnsOAkFQNsj/PKAAQPPAAMqDhQNEDnJXHGQJzHaFJKyQFbLYAAOnQAAPLmLNXQl4Mvq0JnQqnJct2FIQuGFOvaAAQu1AAtEk9g");
	mask.setTransform(472,412.975);

	// extra
	this.xtr = new lib.extra();
	this.xtr.name = "xtr";
	this.xtr.setTransform(475,415,1.5385,1.5385,0,0,0,325,325);

	var maskedShapeInstanceList = [this.xtr];

	for(var shapedInstanceItr = 0; shapedInstanceItr < maskedShapeInstanceList.length; shapedInstanceItr++) {
		maskedShapeInstanceList[shapedInstanceItr].mask = mask;
	}

	this.timeline.addTween(cjs.Tween.get(this.xtr).wait(1));

	// white
	this.instance = new lib.bubble1();
	this.instance.setTransform(0,0,1.5733,1.5644);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.unibol, new cjs.Rectangle(0,0,944,826), null);


(lib.tree2 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.instance = new lib.stam("synched",0);
	this.instance.setTransform(0.4,-61.8,1,1,0,0,0,0,-61.8);

	this.shape = new cjs.Shape();
	this.shape.graphics.f("#5EC26F").s().p("AjAIfQhQhuAAiaQAAjQBQlOQBcmEBkAAQBkAABdGEQBQFPAADPQAACahQBuQhRBthwAAQhxAAhPhtg");
	this.shape.setTransform(0.025,-93.925);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape},{t:this.instance}]}).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-27.3,-159.1,54.7,159.1);


(lib.tree1 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.instance = new lib.stam("synched",0);
	this.instance.setTransform(0.55,-61.8,1,1,0,0,0,0,-61.8);

	this.shape = new cjs.Shape();
	this.shape.graphics.f("#69D97C").s().p("AjAIfQhQhtAAibQAAjQBQlNQBcmFBkAAQBkAABdGFQBQFOAADPQAACbhQBtQhQBthxAAQhxAAhPhtg");
	this.shape.setTransform(0.025,-94.275);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape},{t:this.instance}]}).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-27.3,-159.4,54.7,159.4);


(lib.thing1_1 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Laag_1
	this.instance = new lib.deer("synched",0);
	this.instance.setTransform(2.7,-57,1,1,0,0,0,2.8,-57);

	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.298)").s().p("AiFAvQg+gEgvgIQgvgHgbgIQgagKAAgKQAAgKAagJQAbgJAvgHQAvgHA+gEQBBgEBEAAQBFAABAAEQA+AEAwAHQAvAHAbAJQAaAJABAKQgBAKgaAKQgbAIgvAHQgwAIg+AEQhAAEhFAAQhEAAhBgEg");
	this.shape.setTransform(6.6,1.025);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape},{t:this.instance}]}).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-32.2,-108.9,73.2,115);


(lib.red = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_3
	this.instance = new lib.square_red();
	this.instance.setTransform(33.3,0.85,0.5844,0.6788,0,0,0,-0.1,-0.2);

	this.instance_1 = new lib.square_red();
	this.instance_1.setTransform(29.15,1,0.4017,0.3644,0,0,0,0.1,0);

	this.instance_2 = new lib.square_red();
	this.instance_2.setTransform(24.05,0.95,0.7837,0.725,0,0,0,-0.1,-0.1);

	this.instance_3 = new lib.square_red();
	this.instance_3.setTransform(19.4,1,0.3153,0.3578,0,0,0,-0.1,0);

	this.instance_4 = new lib.square_red();
	this.instance_4.setTransform(13.4,0.75,1.0591,1.161,0,0,0,-0.1,-0.2);

	this.instance_5 = new lib.square_red();
	this.instance_5.setTransform(4.5,1,1.022,0.3644);

	this.instance_6 = new lib.square_red();
	this.instance_6.setTransform(-1.7,0.9,0.4324,0.8649,0,0,0,-0.2,-0.1);

	this.instance_7 = new lib.square_red();
	this.instance_7.setTransform(-6.2,1,0.6611,0.3214,0,0,0,-0.1,0);

	this.instance_8 = new lib.square_red();
	this.instance_8.setTransform(-10.8,0.9,0.4324,0.7964,0,0,0,-0.2,-0.1);

	this.instance_9 = new lib.square_red();
	this.instance_9.setTransform(-15.25,1,0.6495,0.4103,0,0,0,-0.1,0);

	this.instance_10 = new lib.square_red();
	this.instance_10.setTransform(-20.65,0.9,0.6411,1.0917,0,0,0,-0.1,-0.1);

	this.instance_11 = new lib.square_red();
	this.instance_11.setTransform(-28.05,1,1.0804,0.4492);

	this.instance_12 = new lib.square_red();
	this.instance_12.setTransform(-34.65,1,0.4509,0.725);

	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FF5A5F").s().p("AkhBEQh3gcAAgoQAAgnB3gcQB4gdCpAAQCqAAB3AdQB4AcAAAnQAAAoh4AcQh3AdiqAAQipAAh4gdg");
	this.shape.setTransform(0,-1);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape},{t:this.instance_12},{t:this.instance_11},{t:this.instance_10},{t:this.instance_9},{t:this.instance_8},{t:this.instance_7},{t:this.instance_6},{t:this.instance_5},{t:this.instance_4},{t:this.instance_3},{t:this.instance_2},{t:this.instance_1},{t:this.instance}]}).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-40.9,-202.9,81.8,211.6);


(lib.green = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_3
	this.instance = new lib.square_green();
	this.instance.setTransform(33.3,0.85,0.5844,0.6788,0,0,0,-0.1,-0.2);

	this.instance_1 = new lib.square_green();
	this.instance_1.setTransform(29.15,1,0.4017,0.3644,0,0,0,0.1,0);

	this.instance_2 = new lib.square_green();
	this.instance_2.setTransform(24.05,0.95,0.7837,0.725,0,0,0,-0.1,-0.1);

	this.instance_3 = new lib.square_green();
	this.instance_3.setTransform(19.4,1,0.3153,0.3578,0,0,0,-0.1,0);

	this.instance_4 = new lib.square_green();
	this.instance_4.setTransform(13.4,0.75,1.0591,1.161,0,0,0,-0.1,-0.2);

	this.instance_5 = new lib.square_green();
	this.instance_5.setTransform(4.5,1,1.022,0.3644);

	this.instance_6 = new lib.square_green();
	this.instance_6.setTransform(-1.7,0.9,0.4324,0.8649,0,0,0,-0.2,-0.1);

	this.instance_7 = new lib.square_green();
	this.instance_7.setTransform(-6.2,1,0.6611,0.3214,0,0,0,-0.1,0);

	this.instance_8 = new lib.square_green();
	this.instance_8.setTransform(-10.8,0.9,0.4324,0.7964,0,0,0,-0.2,-0.1);

	this.instance_9 = new lib.square_green();
	this.instance_9.setTransform(-15.25,1,0.6495,0.4103,0,0,0,-0.1,0);

	this.instance_10 = new lib.square_green();
	this.instance_10.setTransform(-20.65,0.9,0.6411,1.0917,0,0,0,-0.1,-0.1);

	this.instance_11 = new lib.square_green();
	this.instance_11.setTransform(-28.05,1,1.0804,0.4492);

	this.instance_12 = new lib.square_green();
	this.instance_12.setTransform(-34.65,1,0.4509,0.725);

	this.shape = new cjs.Shape();
	this.shape.graphics.f("#3ADD7E").s().p("AkhBEQh3gcAAgoQAAgnB3gcQB4gdCpAAQCqAAB3AdQB4AcAAAnQAAAoh4AcQh3AdiqAAQipAAh4gdg");
	this.shape.setTransform(0,-1);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape},{t:this.instance_12},{t:this.instance_11},{t:this.instance_10},{t:this.instance_9},{t:this.instance_8},{t:this.instance_7},{t:this.instance_6},{t:this.instance_5},{t:this.instance_4},{t:this.instance_3},{t:this.instance_2},{t:this.instance_1},{t:this.instance}]}).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-40.9,-202.9,81.8,211.6);


(lib.thing3_1 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	this.isSingleFrame = false;
	// timeline functions:
	this.frame_0 = function() {
		if(this.isSingleFrame) {
			return;
		}
		if(this.totalFrames == 1) {
			this.isSingleFrame = true;
		}
		gsap.fromTo(this.gsm,0.5,{rotation:-12},{rotation:12,yoyo: true,repeat:-1,ease:"sine.inOut"})
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(1));

	// Laag_1
	this.gsm = new lib.toestel("synched",0);
	this.gsm.name = "gsm";
	this.gsm.setTransform(0.25,-116.85,0.9604,0.9604);

	this.instance = new lib.signal();
	this.instance.setTransform(11.3,-123.2,0.7022,0.7022,180,0,0,84,1.9);
	this.instance.alpha = 0.5;

	this.instance_1 = new lib.signal();
	this.instance_1.setTransform(-15.3,-123.15,0.7022,0.7022,0,0,0,84,1.8);
	this.instance_1.alpha = 0.5;

	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.298)").s().p("AiEAvQg/gEgvgIQgvgHgbgIQgagKAAgKQAAgKAagJQAbgJAvgHQAvgHA/gEQBAgEBEAAQBFAABAAEQA+AEAwAHQAvAHAbAJQAbAJAAAKQAAAKgbAKQgbAIgvAHQgwAIg+AEQhAAEhFAAQhEAAhAgEg");
	this.shape.setTransform(-0.25,1.025);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape},{t:this.instance_1},{t:this.instance},{t:this.gsm}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.thing3_1, new cjs.Rectangle(-93.2,-190.8,182.5,196.9), null);


(lib.thing6 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Laag_1
	this.mirror = new lib._log("synched",0);
	this.mirror.name = "mirror";
	this.mirror.setTransform(-2.25,-24.2);

	this.timeline.addTween(cjs.Tween.get(this.mirror).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-71.4,-62.8,138.3,77.2);


(lib.purple = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FFFFFF").s().p("AgVA5QgEgEAAgGQAAgFAEgEQAEgFAGAAQAHAAADAFQADADAAAGQAAAGgCADQgEAEgGAAQgIAAgDgDgAgVAZIgCgSQAAgJAEgGQADgDAIgGIAHgFQACgDAAgFQAAgJgJAAQgFAAgLADIgDgTQALgFANABQARAAAIAJQAGAGAAALQAAALgGAJQgFAGgLAGQgFACgBADQgBADAAAFIAAANg");
	this.shape.setTransform(100.95,-27.1);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#FFFFFF").s().p("AgVAyQgFgHAAgPIAAhXIAbAAIAAAfIAWAAIAAAWIgWAAIAAAhQABAMAJAAQAEAAAGgDIAGASQgJAGgPAAQgSAAgGgKg");
	this.shape_1.setTransform(95,-27.125);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#FFFFFF").s().p("AgnAEQAAgWAMgOQAMgNAVAAQAPAAARAHIAAA/IADATIgYAAIgCgIIAAAAQgIAKgNAAQgiAAABgqgAgLACQAAAYALAAQAFAAADgDQADgDgBgEIAAgoIgIgBQgNAAAAAbg");
	this.shape_2.setTransform(86.9,-25.7);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#FFFFFF").s().p("AgoATQAAgWALgOQAMgOAUAAIAIABIAAgdIAcAAIAABiIACATIgYAAIgCgIIgBAAQgFAKgOAAQgjAAAAgpgAgLAQQAAAYALAAQAEAAAEgDQADgDAAgDIAAgoIgHgCQgPAAAAAbg");
	this.shape_3.setTransform(77.85,-27.125);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#FFFFFF").s().p("AgkACQAAgSALgOQAMgPAUAAQAOAAAHAHQAIAGAAAOQAAAbgrACQACAOAOAAQAKAAALgHIAHASQgOAKgSAAQgpAAAAgsgAgEgTQgEAFAAAIQAIAAAFgDQAHgEAAgFQAAgHgHAAQgFAAgEAGg");
	this.shape_4.setTransform(66.525,-25.7);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#FFFFFF").s().p("AgbBMIAHgUQAGADAFAAQAIAAAAgMIAAhZIAcAAIAABaQAAAQgFAHQgGALgRAAQgPAAgLgGgAACg5QgDgDAAgHQAAgGADgEQAEgEAHAAQAHAAAEAEQAEAEAAAGQAAAHgEADQgEAEgHAAQgHAAgEgEg");
	this.shape_5.setTransform(59.125,-25.75);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#FFFFFF").s().p("AgVAyQgFgHAAgPIAAhXIAbAAIAAAfIAWAAIAAAWIgWAAIAAAhQAAAMALAAQAEAAAFgDIAGASQgJAGgPAAQgSAAgGgKg");
	this.shape_6.setTransform(52.45,-27.125);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#FFFFFF").s().p("AgVArQgIgDgGgEIAIgTQAOAJALAAQAIgBgBgGQAAgDgCgDIgHgDQgOgEgEgEQgKgGABgMQAAgNAKgIQAKgIANAAQATAAAOAMIgMARQgLgJgJAAQgGAAAAAHQAAAFAKAEQANAEAFAFQAIAFAAAMQAAAOgJAIQgJAHgPAAQgLAAgKgDg");
	this.shape_7.setTransform(45.35,-25.7);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f("#FFFFFF").s().p("AgNA/IAAhWIAcAAIAABWgAgKgmQgEgDAAgHQAAgGAEgEQAEgEAGAAQAGAAAFAEQAEAFAAAFQAAAGgEAEQgFAEgGAAQgGAAgEgEg");
	this.shape_8.setTransform(39.65,-27.65);

	this.shape_9 = new cjs.Shape();
	this.shape_9.graphics.f("#FFFFFF").s().p("AAPA5IgOg9IAAAAIgNA9IgfAAIgYhxIAdAAIANBIIAOg/IAbAAIAMA8IAAAAIALhFIAdAAIgWBxg");
	this.shape_9.setTransform(30.725,-27);

	this.copy = new lib.purple_copy();
	this.copy.name = "copy";
	this.copy.setTransform(12,-49);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.copy},{t:this.shape_9},{t:this.shape_8},{t:this.shape_7},{t:this.shape_6},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	// Layer_1
	this.shape_10 = new cjs.Shape();
	this.shape_10.graphics.f("#8891F3").s().p("ApIINQgeAAgYgMQgVgJgRgRQgmgmAAg2IAAr3QAAg2AmgmQAmgmA2AAII5gUIJZgNQA1AAAmAmQAmAmAAA1IAAL4QAAA1gmAnQgmAmg1AAItNAhQh7AEhRAAQhSAAgngEg");
	this.shape_10.setTransform(83,3.85);

	this.timeline.addTween(cjs.Tween.get(this.shape_10).wait(1));

	// Layer_3
	this.arrow = new lib.purple_arrow();
	this.arrow.name = "arrow";
	this.arrow.setTransform(-6.6,1.25,1,1,45.0006,0,0,-0.1,26.2);

	this.timeline.addTween(cjs.Tween.get(this.arrow).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.purple, new cjs.Rectangle(-6.5,-49,161,105.7), null);


(lib.navi = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.steer = new lib.steer();
	this.steer.name = "steer";
	this.steer.setTransform(79,27,1,1,0,0,0,27,27);

	this.rigt = new lib.arrow();
	this.rigt.name = "rigt";
	this.rigt.setTransform(137.8,27.5,1,1,0,0,180,20.2,18.5);

	this.left = new lib.arrow();
	this.left.name = "left";
	this.left.setTransform(20.2,27.5,1,1,0,0,0,20.2,18.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.left},{t:this.rigt},{t:this.steer}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.navi, new cjs.Rectangle(0,0,158,54), null);


(lib.tree3 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.instance = new lib.tree1("synched",0);
	this.instance.setTransform(-19.4,-72.3,1,1,0,0,0,0,-79.8);

	this.instance_1 = new lib.tree2("synched",0);
	this.instance_1.setTransform(18.45,-80.5,1,1,0,0,0,0,-79.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_1},{t:this.instance}]}).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-46.7,-160.1,92.5,167.6);


(lib.bush3 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.instance = new lib.bush1("synched",0);
	this.instance.setTransform(-22,-17.4,1,1,0,0,0,0,-22.2);

	this.instance_1 = new lib.bush2("synched",0);
	this.instance_1.setTransform(-1,-29.6,1,1,0,0,0,0,-28.8);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_1},{t:this.instance}]}).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-49.8,-58.4,84.8,63.199999999999996);


(lib.sun = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	this.isSingleFrame = false;
	// timeline functions:
	this.frame_0 = function() {
		if(this.isSingleFrame) {
			return;
		}
		if(this.totalFrames == 1) {
			this.isSingleFrame = true;
		}
		with(this){
		gsap.to(s2,9,{rotation:360,repeat:-1,ease:Linear.easeNone})
		gsap.to(s3,12,{rotation:-360,repeat:-1,ease:Linear.easeNone})	
		gsap.to(s1,3,{scale:1.1,yoyo: true,repeat:-1,ease: "sine.inOut"})
		gsap.to(s2,3,{scale:1.1,yoyo: true,repeat:-1,delay:-2,ease: "sine.inOut"})	
		gsap.to(s3,3,{scale:1.1,yoyo: true,repeat:-1,delay:-4,ease: "sine.inOut"})	
		
		}
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(1));

	// Layer_1
	this.s1 = new lib.sun_inner("synched",0);
	this.s1.name = "s1";
	this.s1.setTransform(-6.8,-3.3);

	this.s2 = new lib.sun_midle("synched",0);
	this.s2.name = "s2";
	this.s2.setTransform(-8.3,-4.1);

	this.s3 = new lib.sun_outer("synched",0);
	this.s3.name = "s3";
	this.s3.setTransform(-3.6,0.75);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.s3},{t:this.s2},{t:this.s1}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.sun, new cjs.Rectangle(-78.6,-75.4,150,152.4), null);


(lib.logo = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.unive = new lib.logo_unive();
	this.unive.name = "unive";

	this.extra = new lib.logo_extra();
	this.extra.name = "extra";
	this.extra.setTransform(0,44);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.extra},{t:this.unive}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.logo, new cjs.Rectangle(0,0,116,53.8), null);


(lib.hand_1 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// timeline functions:
	this.frame_0 = function() {
		this.stop();
	}
	this.frame_73 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(73).call(this.frame_73).wait(1));

	// Layer_4 (mask)
	var mask = new cjs.Shape();
	mask._off = true;
	var mask_graphics_0 = new cjs.Graphics().p("AK9CmIAEAAIAFEYg");
	var mask_graphics_1 = new cjs.Graphics().p("ANUCWIAFAAIAFEYg");
	var mask_graphics_2 = new cjs.Graphics().p("ANUCWIAKAAIAAEYg");
	var mask_graphics_3 = new cjs.Graphics().p("ANSCWIAOAAIgEEYg");
	var mask_graphics_4 = new cjs.Graphics().p("ANQCWIATAAIgKEYg");
	var mask_graphics_5 = new cjs.Graphics().p("ANNCWIAYAAIgOEYg");
	var mask_graphics_6 = new cjs.Graphics().p("ANLCWIAdAAIgTEYg");
	var mask_graphics_7 = new cjs.Graphics().p("ANICWQARgBARACIgYEXg");
	var mask_graphics_8 = new cjs.Graphics().p("ANDCWQAWgBAWADIgiEWg");
	var mask_graphics_9 = new cjs.Graphics().p("AM/CWQAagBAbAEIgrEVg");
	var mask_graphics_10 = new cjs.Graphics().p("AM6CWQAggBAeAGIg0ETg");
	var mask_graphics_11 = new cjs.Graphics().p("AMzCWQAngBAlAJIhCEQg");
	var mask_graphics_12 = new cjs.Graphics().p("AMsCWQAugCAsAOIhQEMg");
	var mask_graphics_13 = new cjs.Graphics().p("AMlCWQA2gCAyATIheEHg");
	var mask_graphics_14 = new cjs.Graphics().p("AMfCWQA8gCA5AYIhsECg");
	var mask_graphics_15 = new cjs.Graphics().p("AMYCWQBEgCA+AeIh4D8g");
	var mask_graphics_16 = new cjs.Graphics().p("AMQCWQBPgDBEAoIiKDzg");
	var mask_graphics_17 = new cjs.Graphics().p("AMICWQBZgDBKAzIiaDog");
	var mask_graphics_18 = new cjs.Graphics().p("AMACWQBkgDBPA/IiqDcg");
	var mask_graphics_19 = new cjs.Graphics().p("AL4CWQBwgEBSBMIi4DQg");
	var mask_graphics_20 = new cjs.Graphics().p("ALyCWQA6gCA2AWQA2AWApArIjGDDg");
	var mask_graphics_21 = new cjs.Graphics().p("ALrCWQBAgCA6AaQA6AaAoAyIjSC0g");
	var mask_graphics_22 = new cjs.Graphics().p("ALlCWQBEgCA+AfQA+AeAoA5IjeCkg");
	var mask_graphics_23 = new cjs.Graphics().p("ALgCWQBJgDBBAkQBBAjAoBAIjpCUg");
	var mask_graphics_24 = new cjs.Graphics().p("ALaCWQBQgDBFAqQBFApAlBJIj1B/g");
	var mask_graphics_25 = new cjs.Graphics().p("ALVCWQBWgDBJAwQBJAxAhBRIkABpg");
	var mask_graphics_26 = new cjs.Graphics().p("ALRCWQBdgDBMA3QBMA3AcBbIkHBSg");
	var mask_graphics_27 = new cjs.Graphics().p("ALOCWQBkgDBPA/QBPA+AVBkIkNA6g");
	var mask_graphics_28 = new cjs.Graphics().p("ALMCWQBrgEBRBHQBRBHANBsIkQAig");
	var mask_graphics_29 = new cjs.Graphics().p("ALLCWQBygEBTBPQBTBPAEB0IkSAKg");
	var mask_graphics_30 = new cjs.Graphics().p("ALVGkIgKkYQBPgDBEApQBEAoAlBHQAmBGgGBRg");
	var mask_graphics_31 = new cjs.Graphics().p("ALUGWIgJkYQBUgDBHAuQBHAtAjBOQAiBOgPBUg");
	var mask_graphics_32 = new cjs.Graphics().p("ALUGHIgJkYQBZgDBKAzQBKAzAfBVQAeBWgYBYg");
	var mask_graphics_33 = new cjs.Graphics().p("ALUF5IgJkYQBegDBNA5QBNA4AaBdQAaBdgkBZg");
	var mask_graphics_34 = new cjs.Graphics().p("ALUFsIgJkYQBkgDBOA/QBPA+AVBkQAVBjgvBbg");
	var mask_graphics_35 = new cjs.Graphics().p("ALUFdIgJkXQBpgEBSBGQBRBGAOBsQAOBrg9BZg");
	var mask_graphics_36 = new cjs.Graphics().p("ALVFQIgKkYQBxgEBTBOQBTBOAFBzQAGBzhMBWg");
	var mask_graphics_37 = new cjs.Graphics().p("ALUFEIgJkYQBXgDBJAxQBJAxAgBTQAgBTgVBWQgUBWhCA7g");
	var mask_graphics_38 = new cjs.Graphics().p("ALUE6IgJkYQBcgDBLA2QBLA1AdBaQAcBZgeBYQgeBYhMA1g");
	var mask_graphics_39 = new cjs.Graphics().p("ALVEwIgKkYQBhgDBNA8QBPA7AXBhQAYBggqBaQgoBZhYAsg");
	var mask_graphics_40 = new cjs.Graphics().p("ALUEpIgJkYQBngEBPBDQBQBBASBnQASBng1BaQg1BahhAgg");
	var mask_graphics_41 = new cjs.Graphics().p("ALUEkIgJkYQBsgEBRBJQBTBIALBuQALBuhBBYQhBBXhrAUg");
	var mask_graphics_42 = new cjs.Graphics().p("ALVEiIgKkYQBygEBTBPQBTBQAEBzQAEB0hNBVQhOBVhyAEg");
	var mask_graphics_43 = new cjs.Graphics().p("AK4I4IAckWIgJkYQBdgDBMA4QBMA3AbBbQAcBagiBaQghBZhQAyQhCAqhMAAQgPAAgPgCg");
	var mask_graphics_44 = new cjs.Graphics().p("AKSIxIBCkPIgJkYQBhgEBPA9QBOA8AWBhQAYBggrBaQgqBahYArQg5Abg6AAQgiAAgjgJg");
	var mask_graphics_45 = new cjs.Graphics().p("AJuIlIBmkDIgJkYQBlgEBQBCQBQBBATBmQATBmg1BaQg0BahgAiQgtAPgsAAQgzAAgzgVg");
	var mask_graphics_46 = new cjs.Graphics().p("AJPIXICFj1IgJkYQBpgEBRBGQBSBGAOBrQAOBqg8BZQg9BZhnAZQghAIgfAAQhEAAhAgjg");
	var mask_graphics_47 = new cjs.Graphics().p("AIzIEICijiIgKkYQBugEBSBLQBSBKAJBvQAKBvhFBYQhFBXhtAPQgUADgTAAQhWAAhJg2g");
	var mask_graphics_48 = new cjs.Graphics().p("AIZHuIC8jMIgKkYQBygEBTBPQBTBPAEB0QAEB0hNBVQhOBVhyAEIgLAAQhrAAhPhMg");
	var mask_graphics_49 = new cjs.Graphics().p("AKfI0QhfgTg+hLIDSi0IgJkYQBggEBNA7QBOA7AYBeQAZBfgoBaQgnBahVAuQg8AfhBAAQgbAAgcgGg");
	var mask_graphics_50 = new cjs.Graphics().p("AKHIuQhfgdg4hTIDkicIgKkYQBjgEBPA+QBOA+AXBiQAWBiguBbQgtBahbAoQg1AXg2AAQgnAAgogMg");
	var mask_graphics_51 = new cjs.Graphics().p("AJxImQhfglgwhdIDyiCIgJkYQBlgEBQBBQBQBBASBmQAUBlg0BbQgyBZhgAjQguAQgtAAQgyAAgygUg");
	var mask_graphics_52 = new cjs.Graphics().p("AJbIdQhegwgohjID/hpIgJkXQBogEBQBEQBRBEAQBpQAQBpg5BaQg5BahkAcQgmAKgkAAQg+AAg7gdg");
	var mask_graphics_53 = new cjs.Graphics().p("AJJITQhcg4gfhoIEGhSIgJkXQBrgEBRBHQBRBGANBtQANBsg9BYQg+BZhpAXQgeAGgdAAQhIAAhCgng");
	var mask_graphics_54 = new cjs.Graphics().p("AI5IIQhahAgXhsIENg6IgKkYQBtgEBSBJQBSBKAKBvQAKBuhDBYQhDBYhsAQQgWAEgWAAQhSAAhHgyg");
	var mask_graphics_55 = new cjs.Graphics().p("AIZHuQhThPgEh0IETgJIgKkYQBygEBTBPQBTBPAEB0QAEB0hNBVQhOBVhyAEIgLAAQhrAAhPhMg");
	var mask_graphics_56 = new cjs.Graphics().p("AKPIxQhegZg7hRQg5hRAFhjIESAPIgJkYQBhgEBPA9QBOA9AWBhQAYBggrBaQgrBahZArQg4Aag7AAQgiAAgkgJg");
	var mask_graphics_57 = new cjs.Graphics().p("AJ/IsQhfggg1hWQg1hXAOhlIEQAnIgJkXQBkgEBOA/QBPA/AVBjQAVBkgvBaQguBahdAnQgzAUg0AAQgrAAgrgOg");
	var mask_graphics_58 = new cjs.Graphics().p("AJzInQhfglgxhbQgxhbAVhlIENA7IgKkYQBmgEBQBBQBPBBAUBlQATBlgzBaQgyBahgAjQguARguAAQgxAAgxgTg");
	var mask_graphics_59 = new cjs.Graphics().p("AJmIiQhfgrgshfQgshfAdhlIEIBNIgJkXQBmgEBRBCQBQBDARBnQASBog2BaQg2BZhiAgQgqANgpAAQg4AAg2gYg");
	var mask_graphics_60 = new cjs.Graphics().p("AJaIcQhegwgnhiQgnhjAkhlIECBgIgJkYQBogEBRBFQBRBEAPBpQAQBpg5BZQg6BahkAcQglAKgkAAQg+AAg8geg");
	var mask_graphics_61 = new cjs.Graphics().p("AJOIVQhdg2ghhlQgihnAshjID7ByIgKkYQBqgEBRBGQBRBGAOBrQAOBrg9BZQg8BZhoAYQghAIgfAAQhFAAg/glg");
	var mask_graphics_62 = new cjs.Graphics().p("AJCIOQhbg7gchpQgchqAzhiIDzCEIgKkYQBrgEBSBJQBSBIAMBsQAMBthBBYQg/BYhrAVQgbAFgaAAQhMAAhEgsg");
	var mask_graphics_63 = new cjs.Graphics().p("AI5IJQhahAgXhsQgYhsA5hgIDrCRIgJkYQBsgEBTBJQBSBKAKBuQALBuhDBYQhDBYhsARQgXAEgWAAQhSAAhHgxg");
	var mask_graphics_64 = new cjs.Graphics().p("AIyICQhZhDgUhuQgShuA+heIDkCdIgKkYQBugEBSBLQBTBLAIBwQAKBwhGBXQhGBWhtAOQgTADgSAAQhXAAhJg4g");
	var mask_graphics_65 = new cjs.Graphics().p("AIpH8QhXhIgPhvQgOhxBEhbIDbCpIgJkYQBvgEBTBMQBTBMAHByQAHBxhIBWQhIBXhvALIgcABQheAAhMg+g");
	var mask_graphics_66 = new cjs.Graphics().p("AIkH4QhWhLgLhxQgKhxBGhaIDWCxIgKkYQBwgEBTBNQBTBNAGBzQAGByhKBWQhJBVhwAJIgXABQhiAAhNhCg");
	var mask_graphics_67 = new cjs.Graphics().p("AIeHzQhUhNgIhyQgIhzBLhXIDQC4IgKkYQBxgEBTBPQBTBOAFBzQAFByhMBVQhLBWhxAGIgRABQhmAAhPhHg");
	var mask_graphics_68 = new cjs.Graphics().p("AIZHuQhThPgEh0QgEhzBOhVIDJC/IgKkYQBygEBTBPQBTBPAEB0QAEB0hNBVQhOBVhyAEIgLAAQhrAAhPhMg");
	var mask_graphics_69 = new cjs.Graphics().p("AKLIwQhfgcg5hSQg4hSAHhkQAIhlBFhIIDFDCIgJkXQBigEBPA9QBOA9AWBjQAXBigsBaQgsBahbAoQg2AZg5AAQgkAAgmgKg");
	var mask_graphics_70 = new cjs.Graphics().p("AKIIvQhfgcg4hUQg4hUAJhkQAJhkBGhHIDDDGIgKkYQBjgEBPA+QBOA+AXBiQAWBigtBaQgtBahcAoQg1AYg3AAQgnAAgmgLg");
	var mask_graphics_71 = new cjs.Graphics().p("AKFIuQhfgeg3hUQg3hVALhkQALhkBIhHIC+DKIgJkYQBigEBPA/QBPA+AWBiQAVBjgtBaQguBahbAnQg1AXg2AAQgoAAgogMg");
	var mask_graphics_72 = new cjs.Graphics().p("AKCItQhfgfg2hWQg2hVANhkQAMhlBJhGIC7DNIgJkXQBigEBPA/QBQA/AVBjQAVBiguBaQgvBahcAnQgzAWg1AAQgpAAgqgNg");
	var mask_graphics_73 = new cjs.Graphics().p("AJ/IsQhfggg1hWQg1hXAOhlQAOhlBKhEIC4DQIgJkXQBkgEBOA/QBPA/AVBjQAVBkgvBaQguBahdAnQgzAUg0AAQgrAAgrgOg");

	this.timeline.addTween(cjs.Tween.get(mask).to({graphics:mask_graphics_0,x:71.0302,y:44.6099}).wait(1).to({graphics:mask_graphics_1,x:86.2052,y:42.9849}).wait(1).to({graphics:mask_graphics_2,x:86.2052,y:42.9849}).wait(1).to({graphics:mask_graphics_3,x:86.4489,y:42.9849}).wait(1).to({graphics:mask_graphics_4,x:86.6828,y:42.9849}).wait(1).to({graphics:mask_graphics_5,x:86.9178,y:42.9849}).wait(1).to({graphics:mask_graphics_6,x:87.1517,y:42.9849}).wait(1).to({graphics:mask_graphics_7,x:87.3867,y:42.9849}).wait(1).to({graphics:mask_graphics_8,x:87.886,y:42.9849}).wait(1).to({graphics:mask_graphics_9,x:88.3572,y:42.9849}).wait(1).to({graphics:mask_graphics_10,x:88.8284,y:42.9849}).wait(1).to({graphics:mask_graphics_11,x:89.5368,y:42.9849}).wait(1).to({graphics:mask_graphics_12,x:90.2161,y:42.9849}).wait(1).to({graphics:mask_graphics_13,x:90.8976,y:42.9849}).wait(1).to({graphics:mask_graphics_14,x:91.5802,y:42.9849}).wait(1).to({graphics:mask_graphics_15,x:92.2348,y:42.9849}).wait(1).to({graphics:mask_graphics_16,x:93.0704,y:42.9849}).wait(1).to({graphics:mask_graphics_17,x:93.8791,y:42.9849}).wait(1).to({graphics:mask_graphics_18,x:94.6608,y:42.9849}).wait(1).to({graphics:mask_graphics_19,x:95.3852,y:42.9849}).wait(1).to({graphics:mask_graphics_20,x:96.0814,y:42.9849}).wait(1).to({graphics:mask_graphics_21,x:96.7215,y:42.9849}).wait(1).to({graphics:mask_graphics_22,x:97.3346,y:42.9849}).wait(1).to({graphics:mask_graphics_23,x:97.86,y:42.9849}).wait(1).to({graphics:mask_graphics_24,x:98.453,y:42.9849}).wait(1).to({graphics:mask_graphics_25,x:98.9605,y:42.9849}).wait(1).to({graphics:mask_graphics_26,x:99.3522,y:42.9849}).wait(1).to({graphics:mask_graphics_27,x:99.6562,y:42.9849}).wait(1).to({graphics:mask_graphics_28,x:99.8456,y:42.9849}).wait(1).to({graphics:mask_graphics_29,x:99.946,y:42.9849}).wait(1).to({graphics:mask_graphics_30,x:99.9505,y:43.9728}).wait(1).to({graphics:mask_graphics_31,x:99.9734,y:45.4115}).wait(1).to({graphics:mask_graphics_32,x:99.969,y:46.8564}).wait(1).to({graphics:mask_graphics_33,x:99.9705,y:48.2413}).wait(1).to({graphics:mask_graphics_34,x:99.9806,y:49.5653}).wait(1).to({graphics:mask_graphics_35,x:99.9671,y:51.0295}).wait(1).to({graphics:mask_graphics_36,x:99.9315,y:52.3688}).wait(1).to({graphics:mask_graphics_37,x:99.9673,y:53.5504}).wait(1).to({graphics:mask_graphics_38,x:99.9607,y:54.607}).wait(1).to({graphics:mask_graphics_39,x:99.9596,y:55.5772}).wait(1).to({graphics:mask_graphics_40,x:99.9648,y:56.2902}).wait(1).to({graphics:mask_graphics_41,x:99.9679,y:56.7794}).wait(1).to({graphics:mask_graphics_42,x:99.956,y:56.9759}).wait(1).to({graphics:mask_graphics_43,x:99.979,y:56.9926}).wait(1).to({graphics:mask_graphics_44,x:99.9663,y:57.007}).wait(1).to({graphics:mask_graphics_45,x:99.9756,y:57.0198}).wait(1).to({graphics:mask_graphics_46,x:99.9754,y:57.0127}).wait(1).to({graphics:mask_graphics_47,x:99.9524,y:57.0005}).wait(1).to({graphics:mask_graphics_48,x:99.956,y:56.9854}).wait(1).to({graphics:mask_graphics_49,x:99.9703,y:57.008}).wait(1).to({graphics:mask_graphics_50,x:99.9846,y:57.0104}).wait(1).to({graphics:mask_graphics_51,x:99.9619,y:57.0191}).wait(1).to({graphics:mask_graphics_52,x:99.9757,y:57.0336}).wait(1).to({graphics:mask_graphics_53,x:99.9604,y:57.023}).wait(1).to({graphics:mask_graphics_54,x:99.9568,y:56.9978}).wait(1).to({graphics:mask_graphics_55,x:99.956,y:56.9854}).wait(1).to({graphics:mask_graphics_56,x:99.9649,y:57.0153}).wait(1).to({graphics:mask_graphics_57,x:99.9806,y:57.0325}).wait(1).to({graphics:mask_graphics_58,x:99.9917,y:57.0144}).wait(1).to({graphics:mask_graphics_59,x:99.9803,y:57.0303}).wait(1).to({graphics:mask_graphics_60,x:99.9656,y:57.016}).wait(1).to({graphics:mask_graphics_61,x:99.9476,y:57.0097}).wait(1).to({graphics:mask_graphics_62,x:99.9454,y:56.9955}).wait(1).to({graphics:mask_graphics_63,x:99.9628,y:56.9985}).wait(1).to({graphics:mask_graphics_64,x:99.9486,y:56.9911}).wait(1).to({graphics:mask_graphics_65,x:99.9661,y:57.0124}).wait(1).to({graphics:mask_graphics_66,x:99.9326,y:56.9999}).wait(1).to({graphics:mask_graphics_67,x:99.9579,y:56.9914}).wait(1).to({graphics:mask_graphics_68,x:99.956,y:56.9854}).wait(1).to({graphics:mask_graphics_69,x:99.9759,y:57.027}).wait(1).to({graphics:mask_graphics_70,x:99.9878,y:57.0154}).wait(1).to({graphics:mask_graphics_71,x:99.971,y:57.0032}).wait(1).to({graphics:mask_graphics_72,x:99.9673,y:57.0249}).wait(1).to({graphics:mask_graphics_73,x:99.9806,y:57.0325}).wait(1));

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.lf(["#A9D4A3","#73B177"],[0,1],-23.9,12.3,25.4,-11.6).s().p("Ag1EBQgZgEgZgLQgYgKgWgOQgUgPgTgSQgTgSgOgUQgOgVgKgYQgKgYgGgZQgFgagBgbQABgaAFgaQAGgYAKgZQAKgYAOgUQAOgVATgTQATgRAUgOQAVgOAZgLQAagKAYgFIADgBQAEgBAFAAQALAAAIAIQAIAHAAALQAAAMgIAHQgIAIgLAAQgUAEgVAIQgSAIgSAMQgRALgPAOQgOAPgMARQgLAQgJAUQgRAnAAApQAAArARAnQAJAUALAQQAMAQAOAOQAOAOASAMQARAMATAHQAnARArAAQAsAAAngRQATgHARgMQARgLAPgPQAOgNANgRQAMgSAHgSQARgnAAgrQAAgpgRgnQgHgSgMgSQgNgRgOgPQgQgOgQgLQgRgLgTgJQgggNgigCIgCAAQgLAAgHgIQgIgIABgLQgBgLAIgHQAHgIALAAIAHABIAgAEQAYAFAaAKQAZALAVAOQAVAOASARQATATAOAVQAOAUAKAYQALAZAFAYQAGAaAAAaQAAAbgGAaQgFAZgLAYQgKAYgOAVQgOAVgTARQgSASgVAPQgVAOgZAKQgYAKgaAFQgbAGgbAAQgaAAgbgGg");
	this.shape.setTransform(172.75,86.25);

	var maskedShapeInstanceList = [this.shape];

	for(var shapedInstanceItr = 0; shapedInstanceItr < maskedShapeInstanceList.length; shapedInstanceItr++) {
		maskedShapeInstanceList[shapedInstanceItr].mask = mask;
	}

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(74));

	// Layer_1_copy
	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#97C893").s().p("AgPAWQgIgIgCgKQgCgKAGgIQAHgKAJgCQALgBAKAGQAHAHADAKQACAJgHAKQgHAKgKACIgDAAQgHAAgJgFg");
	this.shape_1.setTransform(151.9293,74.5686);
	this.shape_1._off = true;

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#97C893").s().p("AgNAYQgJgHgCgKQgEgKAGgIQAGgLAJgDQAKgDALAHQAIAFAEAKQACAJgFAKQgHALgJADIgGAAQgGAAgIgDg");
	this.shape_2.setTransform(157.1758,68.2481);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.shape_1}]},62).to({state:[{t:this.shape_1}]},1).to({state:[{t:this.shape_1}]},1).to({state:[{t:this.shape_1}]},1).to({state:[{t:this.shape_1}]},1).to({state:[{t:this.shape_1}]},1).to({state:[{t:this.shape_1}]},1).to({state:[{t:this.shape_1}]},1).to({state:[{t:this.shape_1}]},1).to({state:[{t:this.shape_1}]},1).to({state:[{t:this.shape_1}]},1).to({state:[{t:this.shape_2}]},1).wait(1));
	this.timeline.addTween(cjs.Tween.get(this.shape_1).wait(62).to({_off:false},0).wait(1).to({x:152.2793,y:73.9186},0).wait(1).to({x:153.2293,y:72.5186},0).wait(1).to({x:153.9293,y:71.6186},0).wait(1).to({x:154.4293,y:71.0186},0).wait(1).to({x:155.0793,y:70.2686},0).wait(1).to({x:155.6793,y:69.6186},0).wait(1).to({x:156.0293,y:69.3186},0).wait(1).to({x:156.2793,y:69.0686},0).wait(1).to({x:156.7293,y:68.6186},0).wait(1).to({x:156.7793},0).to({_off:true},1).wait(1));

	// Layer_1
	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#B8B9CD").s().p("AhrICQgxgJgzgVQgwgUgrgdQgtgdgigjQgjgigfgsQgcgqgVguQgVgwgKgzQgLg4AAgyQAAgxALg4QAKgyAVgxQAVguAcgrQAfgrAjgiQAigiAtgfQAsgcAvgUQAygUAygKIAHgBQAIgEAJAAQAWAAAQAQQAQAQAAAWQAAAWgQAPQgPAQgWAAQgrAIgoARQgnAQgiAWQgiAYgdAcQgbAagZAkQgWAhgSAnQghBOAABUQAABVAhBOQASAoAWAgQAZAkAbAaQAeAdAhAWQAhAXAoAQQBPAhBWAAQBYAABOghQAogQAhgXQAigWAdgdQAcgcAYgiQAXggARgoQAhhOAAhVQAAhUghhOQgRgngXghQgYgigcgcQgdgcgigYQgigWgngQQhBgbhEgFIgDAAQgWAAgPgPQgPgQgBgWQABgWAPgQQAPgPAWAAQAIAAAGACQAeACAiAHQAyAKAyAUQAwAVArAbQArAeAkAjQAlAkAdApQAcArAVAuQAVAxAKAyQAKAzABA2QAAAzgLA3QgKAzgVAwQgVAugcAqQgfAtgjAhQgjAjgsAdQgsAdgvAUQgyAUgyAKQg1ALg3AAQg1AAg2gLg");
	this.shape_3.setTransform(172.7245,86.25,0.5,0.5);

	this.timeline.addTween(cjs.Tween.get(this.shape_3).wait(74));

	// Layer_1
	this.h = new lib.h();
	this.h.name = "h";
	this.h.setTransform(122.2,285,1,1,0,0,0,122.2,285);

	this.timeline.addTween(cjs.Tween.get(this.h).wait(74));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,244.5,400);


(lib.fin = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.instance = new lib.ClipGroup();
	this.instance.setTransform(40.3,37.6,1,1,0,0,0,40.3,37.6);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.fin, new cjs.Rectangle(0,0,80.6,75.3), null);


(lib.f9 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1_copy
	this.fin = new lib.fin();
	this.fin.name = "fin";
	this.fin.setTransform(72.3,67.6,1,1,0,0,0,40.3,37.6);
	this.fin.alpha = 0.2813;

	this.timeline.addTween(cjs.Tween.get(this.fin).wait(1));

	// Layer_1
	this.instance = new lib.Symbol1();
	this.instance.setTransform(70.2,70.2,1,1,0,0,0,70.2,70.2);
	this.instance.shadow = new cjs.Shadow("rgba(204,204,204,1)",2,3,5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.f9, new cjs.Rectangle(-4,-3,156,156), null);


(lib.f8 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1_copy
	this.fin = new lib.fin();
	this.fin.name = "fin";
	this.fin.setTransform(70.1,65.5,1,1,0,0,0,40.3,37.6);
	this.fin.alpha = 0.5;

	this.timeline.addTween(cjs.Tween.get(this.fin).wait(1));

	// Layer_1
	this.instance = new lib.Symbol1();
	this.instance.setTransform(70.2,70.2,1,1,0,0,0,70.2,70.2);
	this.instance.shadow = new cjs.Shadow("rgba(204,204,204,1)",2,3,5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.f8, new cjs.Rectangle(-4,-3,156,156), null);


(lib.f7 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1_copy
	this.fin = new lib.fin();
	this.fin.name = "fin";
	this.fin.setTransform(72.3,67.6,1,1,0,0,0,40.3,37.6);
	this.fin.alpha = 0.3008;

	this.timeline.addTween(cjs.Tween.get(this.fin).wait(1));

	// Layer_1
	this.instance = new lib.Symbol1();
	this.instance.setTransform(70.2,70.2,1,1,0,0,0,70.2,70.2);
	this.instance.shadow = new cjs.Shadow("rgba(204,204,204,1)",2,3,5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.f7, new cjs.Rectangle(-4,-3,156,156), null);


(lib.f6 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1_copy
	this.fin = new lib.fin();
	this.fin.name = "fin";
	this.fin.setTransform(72.3,67.6,1,1,0,0,0,40.3,37.6);
	this.fin.alpha = 0.6602;

	this.timeline.addTween(cjs.Tween.get(this.fin).wait(1));

	// Layer_1
	this.instance = new lib.Symbol1();
	this.instance.setTransform(70.2,70.2,1,1,0,0,0,70.2,70.2);
	this.instance.shadow = new cjs.Shadow("rgba(204,204,204,1)",2,3,5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.f6, new cjs.Rectangle(-4,-3,156,156), null);


(lib.f5 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1_copy
	this.fin = new lib.fin();
	this.fin.name = "fin";
	this.fin.setTransform(72.3,67.6,1,1,0,0,0,40.3,37.6);
	this.fin.alpha = 0.7617;

	this.timeline.addTween(cjs.Tween.get(this.fin).wait(1));

	// Layer_1
	this.instance = new lib.Symbol1();
	this.instance.setTransform(70.2,70.2,1,1,0,0,0,70.2,70.2);
	this.instance.shadow = new cjs.Shadow("rgba(204,204,204,1)",2,3,5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.f5, new cjs.Rectangle(-4,-3,156,156), null);


(lib.f4 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1_copy
	this.fin = new lib.fin();
	this.fin.name = "fin";
	this.fin.setTransform(72.3,67.6,1,1,0,0,0,40.3,37.6);
	this.fin.alpha = 0.7695;

	this.timeline.addTween(cjs.Tween.get(this.fin).wait(1));

	// Layer_1
	this.instance = new lib.Symbol1();
	this.instance.setTransform(70.2,70.2,1,1,0,0,0,70.2,70.2);
	this.instance.shadow = new cjs.Shadow("rgba(204,204,204,1)",2,3,5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.f4, new cjs.Rectangle(-4,-3,156,156), null);


(lib.f3 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1_copy
	this.fin = new lib.fin();
	this.fin.name = "fin";
	this.fin.setTransform(72.3,67.6,1,1,0,0,0,40.3,37.6);
	this.fin.alpha = 0.5117;

	this.timeline.addTween(cjs.Tween.get(this.fin).wait(1));

	// Layer_1
	this.instance = new lib.Symbol1();
	this.instance.setTransform(70.2,70.2,1,1,0,0,0,70.2,70.2);
	this.instance.shadow = new cjs.Shadow("rgba(204,204,204,1)",2,3,5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.f3, new cjs.Rectangle(-4,-3,156,156), null);


(lib.f2 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1_copy
	this.fin = new lib.fin();
	this.fin.name = "fin";
	this.fin.setTransform(72.3,67.6,1,1,0,0,0,40.3,37.6);
	this.fin.alpha = 0.4219;

	this.timeline.addTween(cjs.Tween.get(this.fin).wait(1));

	// Layer_1
	this.instance = new lib.Symbol1();
	this.instance.setTransform(70.2,70.2,1,1,0,0,0,70.2,70.2);
	this.instance.shadow = new cjs.Shadow("rgba(204,204,204,1)",2,3,5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.f2, new cjs.Rectangle(-4,-3,156,156), null);


(lib.f1 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.fin = new lib.fin();
	this.fin.name = "fin";
	this.fin.setTransform(72.3,67.6,1,1,0,0,0,40.3,37.6);

	this.timeline.addTween(cjs.Tween.get(this.fin).wait(1));

	// Layer_1
	this.instance = new lib.Symbol1();
	this.instance.setTransform(70.2,70.2,1,1,0,0,0,70.2,70.2);
	this.instance.shadow = new cjs.Shadow("rgba(204,204,204,1)",2,3,5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.f1, new cjs.Rectangle(-4,-3,156,156), null);


(lib.cta_circle = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_3 (mask)
	var mask = new cjs.Shape();
	mask._off = true;
	mask.graphics.p("AhXBcQgggdAAg4QAAhFAoggQAggZA1AAQA0AAAeAcQAgAeAAA4QAAA/gkAhQghAdg5AAQgzAAgegcg");
	mask.setTransform(12,12);

	// Layer_2
	this.arrow = new lib.cta_arrow();
	this.arrow.name = "arrow";
	this.arrow.setTransform(5.55,7.85);

	var maskedShapeInstanceList = [this.arrow];

	for(var shapedInstanceItr = 0; shapedInstanceItr < maskedShapeInstanceList.length; shapedInstanceItr++) {
		maskedShapeInstanceList[shapedInstanceItr].mask = mask;
	}

	this.timeline.addTween(cjs.Tween.get(this.arrow).wait(1));

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FFFFFF").s().p("AhXBcQgggdAAg4QAAhFAoggQAggZA1AAQA0AAAeAcQAgAeAAA4QAAA/gkAhQghAdg5AAQgzAAgegcg");
	this.shape.setTransform(12,12);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.cta_circle, new cjs.Rectangle(0,0,24,24), null);


(lib.car_person03 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.instance = new lib.head("synched",0);
	this.instance.setTransform(0.25,-3.75);

	this.shape = new cjs.Shape();
	this.shape.graphics.f("#125C30").s().p("AhdBeQgrghABg9IAAgCQAIg1AMgWQAWgnA4gDIBLAAQA3ADAWAnQAMAWAIA1IAAACQACAzgqAjQgnAfg4ADIgJAAQgyAAgigag");
	this.shape.setTransform(0.002,17.9391);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape},{t:this.instance}]}).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-13.5,-17.9,27.1,47.9);


(lib.car_person02 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.instance = new lib.head("synched",0);
	this.instance.setTransform(0.25,-3.75);

	this.shape = new cjs.Shape();
	this.shape.graphics.f("#949BFF").s().p("AhdBeQgrghABg9IAAgCQAIg1AMgWQAWgnA4gDIBLAAQA3ADAWAnQAMAWAIA1IAAACQACAzgqAjQgnAfg4ADIgJAAQgyAAgigag");
	this.shape.setTransform(0.002,17.9391);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape},{t:this.instance}]}).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-13.5,-17.9,27.1,47.9);


(lib.car_person01 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.instance = new lib.head("synched",0);
	this.instance.setTransform(0.25,-3.75);

	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FF965A").s().p("AhdBeQgrghABg9IAAgCQAIg1AMgWQAWgnA4gDIBLAAQA3ADAWAnQAMAWAIA1IAAACQACAzgqAjQgnAfg4ADIgJAAQgyAAgigag");
	this.shape.setTransform(0.002,17.9391);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape},{t:this.instance}]}).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-13.5,-17.9,27.1,47.9);


(lib.bg = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.road = new lib.road();
	this.road.name = "road";
	this.road.setTransform(-0.15,146.55,1,1,0,0,0,251.2,153.4);

	this.instance = new lib.ramp("synched",0);
	this.instance.setTransform(0.2,-42.2,1.791,0.9206,0,0,0,0.1,-69.7);

	this.shape = new cjs.Shape();
	this.shape.graphics.f("#B9E4F3").s().p("Eg+fAyMMAAAhkXMB8/AAAMAAABkXg");
	this.shape.setTransform(-100,-278.875);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape},{t:this.instance},{t:this.road}]}).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-500,-600,804.1,900);


(lib._animal = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.instance = new lib.deer("synched",0);
	this.instance.setTransform(-0.6,64.95,1.2482,1.2482,0,0,0,-0.1,0);

	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.298)").s().p("AiEAvQg/gEgvgIQgvgHgbgIQgagKgBgKQABgKAagJQAbgJAvgHQAvgHA/gEQA/gEBFAAQBFAABAAEQA+AEAwAHQAvAHAbAJQAbAJAAAKQAAAKgbAKQgbAIgvAHQgwAIg+AEQhAAEhFAAQhFAAg/gEg");
	this.shape.setTransform(6.2,65.975);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape},{t:this.instance}]}).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-40.5,-71,81.1,142.1);


(lib.thing7 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Laag_1
	this.mirror = new lib._animal("synched",0);
	this.mirror.name = "mirror";
	this.mirror.setTransform(0.4,-64.95);

	this.timeline.addTween(cjs.Tween.get(this.mirror).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-40.1,-135.9,81.1,142);


(lib.handWrap = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.hand = new lib.hand_1();
	this.hand.name = "hand";
	this.hand.setTransform(118,582.4,1,1,0,0,0,118,582.4);

	this.timeline.addTween(cjs.Tween.get(this.hand).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.handWrap, new cjs.Rectangle(0,0,244.5,400), null);


(lib.game = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// traffic
	this.traffic = new lib.empty();
	this.traffic.name = "traffic";
	this.traffic.setTransform(250,600);

	this.timeline.addTween(cjs.Tween.get(this.traffic).wait(1));

	// stripes
	this.stripes = new lib.empty();
	this.stripes.name = "stripes";
	this.stripes.setTransform(250,600);

	this.timeline.addTween(cjs.Tween.get(this.stripes).wait(1));

	// environment
	this.trees = new lib.empty();
	this.trees.name = "trees";
	this.trees.setTransform(250,600);

	this.cl0 = new lib.cloud();
	this.cl0.name = "cl0";
	this.cl0.setTransform(39.95,265.4,0.544,0.5424,0,0,0,50.5,35.2);

	this.cl4 = new lib.cloud();
	this.cl4.name = "cl4";
	this.cl4.setTransform(470.8,244.3,0.6924,0.6909,0,0,0,50.6,35.1);

	this.cl3 = new lib.cloud();
	this.cl3.name = "cl3";
	this.cl3.setTransform(241.4,258.65,0.8902,0.8886,0,0,0,50.7,35.1);

	this.cl2 = new lib.cloud();
	this.cl2.name = "cl2";
	this.cl2.setTransform(132.65,274.7,0.4946,0.4939,0,0,0,50.5,35.1);

	this.cl1 = new lib.cloud();
	this.cl1.name = "cl1";
	this.cl1.setTransform(196.05,207.6,1,1,0,0,0,50.6,35);

	this.sun = new lib.sun();
	this.sun.name = "sun";
	this.sun.setTransform(354.05,264.65,0.4668,0.4664,0,0,0,0.1,0.1);

	this.bg = new lib.bg();
	this.bg.name = "bg";
	this.bg.setTransform(250,600);
	this.bg.cache(-502,-602,808,904);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.bg},{t:this.sun},{t:this.cl1},{t:this.cl2},{t:this.cl3},{t:this.cl4},{t:this.cl0},{t:this.trees}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.game, new cjs.Rectangle(-250,0,804.1,900), null);


(lib.fingers1 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.f10 = new lib.f1();
	this.f10.name = "f10";
	this.f10.setTransform(68.6,39.4,0.15,0.15,14.9949,0,0,70.8,70.8);

	this.f09 = new lib.f1();
	this.f09.name = "f09";
	this.f09.setTransform(58.6,42.4,0.22,0.22,-9.9955,0,0,70.7,70.6);

	this.f08 = new lib.f1();
	this.f08.name = "f08";
	this.f08.setTransform(68.6,70.4,0.25,0.25,4.9972,0,0,70.4,70.5);

	this.f02 = new lib.f1();
	this.f02.name = "f02";
	this.f02.setTransform(84.6,29.4,0.2,0.2,9.9971,0,0,70.9,70.8);

	this.f03 = new lib.f1();
	this.f03.name = "f03";
	this.f03.setTransform(37.6,29.4,0.18,0.18,-14.9978,0,0,70.5,70.7);

	this.f04 = new lib.f1();
	this.f04.name = "f04";
	this.f04.setTransform(62.55,13.4,0.25,0.25,24.9991,0,0,70.5,70.4);

	this.f05 = new lib.f1();
	this.f05.name = "f05";
	this.f05.setTransform(82.6,51.4,0.19,0.19,-29.9961,0,0,70.5,70.5);

	this.f06 = new lib.f1();
	this.f06.name = "f06";
	this.f06.setTransform(19.6,46.45,0.3,0.3,50,0,0,70.5,70.7);

	this.f07 = new lib.f1();
	this.f07.name = "f07";
	this.f07.setTransform(39.6,62.4,0.25,0.25,0,0,0,70.4,70.4);

	this.f01 = new lib.f1();
	this.f01.name = "f01";
	this.f01.setTransform(57.2,62,0.25,0.25,0,0,0,70.4,70.4);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.f01},{t:this.f07},{t:this.f06},{t:this.f05},{t:this.f04},{t:this.f03},{t:this.f02},{t:this.f08},{t:this.f09},{t:this.f10}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.fingers1, new cjs.Rectangle(-14,-13,126.3,115.3), null);


(lib.fingers = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.f9 = new lib.f9();
	this.f9.name = "f9";
	this.f9.setTransform(111.1,74.25,0.235,0.233,0,0,0,71.1,70.6);
	this.f9.alpha = 0;

	this.f1 = new lib.f1();
	this.f1.name = "f1";
	this.f1.setTransform(301.05,161.4,0.5,0.5,0,0,0,70.2,70.2);
	this.f1.alpha = 0;

	this.f8 = new lib.f8();
	this.f8.name = "f8";
	this.f8.setTransform(337.15,280.9,0.3988,0.3976,0,0,0,70.7,71);
	this.f8.alpha = 0;

	this.f7 = new lib.f7();
	this.f7.name = "f7";
	this.f7.setTransform(42,53,0.3703,0.3694,0,0,0,70.6,70.9);
	this.f7.alpha = 0;

	this.f6 = new lib.f6();
	this.f6.name = "f6";
	this.f6.setTransform(257,225,0.4607,0.46,0,0,0,70.5,70.8);
	this.f6.alpha = 0;

	this.f5 = new lib.f5();
	this.f5.name = "f5";
	this.f5.setTransform(174,56.25,0.4607,0.46,0,0,0,70.5,70.8);
	this.f5.alpha = 0;

	this.f4 = new lib.f4();
	this.f4.name = "f4";
	this.f4.setTransform(129.1,129.05,0.41,0.41,0,0,0,70.6,70.8);
	this.f4.alpha = 0;

	this.f3 = new lib.f3();
	this.f3.name = "f3";
	this.f3.setTransform(377.15,164.5,0.3704,0.3704,0,0,0,70.2,70.4);
	this.f3.alpha = 0;

	this.f2 = new lib.f2();
	this.f2.name = "f2";
	this.f2.setTransform(166.05,215.6,0.46,0.46,0,0,0,70.4,70.5);
	this.f2.alpha = 0;

	this.f9_1 = new lib.f9();
	this.f9_1.name = "f9_1";
	this.f9_1.setTransform(434.9,172.65,0.235,0.233,0,0,0,71.1,70.6);
	this.f9_1.alpha = 0;

	this.f1_1 = new lib.f1();
	this.f1_1.name = "f1_1";
	this.f1_1.setTransform(128,289,0.5,0.5,0,0,0,70.2,70.2);
	this.f1_1.alpha = 0;

	this.f8_1 = new lib.f8();
	this.f8_1.name = "f8_1";
	this.f8_1.setTransform(241,123.5,0.3988,0.3976,0,0,0,70.7,71);
	this.f8_1.alpha = 0;

	this.f7_1 = new lib.f7();
	this.f7_1.name = "f7_1";
	this.f7_1.setTransform(79.2,194.25,0.3703,0.3694,0,0,0,70.6,70.9);
	this.f7_1.alpha = 0;

	this.f6_1 = new lib.f6();
	this.f6_1.name = "f6_1";
	this.f6_1.setTransform(417.2,48.7,0.4607,0.46,0,0,0,70.5,70.8);
	this.f6_1.alpha = 0;

	this.f5_1 = new lib.f5();
	this.f5_1.name = "f5_1";
	this.f5_1.setTransform(345.25,80.55,0.4607,0.46,0,0,0,70.5,70.8);
	this.f5_1.alpha = 0;

	this.f4_1 = new lib.f4();
	this.f4_1.name = "f4_1";
	this.f4_1.setTransform(266.25,32.35,0.41,0.41,0,0,0,70.6,70.8);
	this.f4_1.alpha = 0;

	this.f3_1 = new lib.f3();
	this.f3_1.name = "f3_1";
	this.f3_1.setTransform(62,124.95,0.3704,0.3704,0,0,0,70.2,70.4);
	this.f3_1.alpha = 0;

	this.f2_1 = new lib.f2();
	this.f2_1.name = "f2_1";
	this.f2_1.setTransform(473.4,115.5,0.46,0.46,0,0,0,70.4,70.5);
	this.f2_1.alpha = 0;

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.f2_1},{t:this.f3_1},{t:this.f4_1},{t:this.f5_1},{t:this.f6_1},{t:this.f7_1},{t:this.f8_1},{t:this.f1_1},{t:this.f9_1},{t:this.f2},{t:this.f3},{t:this.f4},{t:this.f5},{t:this.f6},{t:this.f7},{t:this.f8},{t:this.f1},{t:this.f9}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.fingers, new cjs.Rectangle(11.9,0.3,505.1,337.59999999999997), null);


(lib.carBody03 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_2
	this.instance = new lib.car_parts("synched",0);
	this.instance.setTransform(-0.15,17.2,1,1,0,0,0,-0.1,0.2);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Layer_1
	this.instance_1 = new lib.car_orange("synched",0);

	this.person = new lib.car_person03("synched",0);
	this.person.name = "person";
	this.person.setTransform(-20.65,-2.6,1,1,0,0,0,0,17.9);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.person},{t:this.instance_1}]}).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-63.5,-42.6,127,85.2);


(lib.carBody02 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_2
	this.instance = new lib.car_parts("synched",0);
	this.instance.setTransform(-0.15,17.2,1,1,0,0,0,-0.1,0.2);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Layer_1
	this.instance_1 = new lib.car_green("synched",0);

	this.person = new lib.car_person02("synched",0);
	this.person.name = "person";
	this.person.setTransform(-20.65,-2.6,1,1,0,0,0,0,17.9);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.person},{t:this.instance_1}]}).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-63.5,-42.6,127,85.2);


(lib.carBody01 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_2
	this.instance = new lib.car_parts("synched",0);
	this.instance.setTransform(-0.15,17.2,1,1,0,0,0,-0.1,0.2);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Layer_1
	this.instance_1 = new lib.car_blue("synched",0);

	this.person = new lib.car_person01("synched",0);
	this.person.name = "person";
	this.person.setTransform(-20.65,-2.6,1,1,0,0,0,0,17.9);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.person},{t:this.instance_1}]}).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-63.5,-42.6,127,85.2);


(lib.car01 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// car
	this.body = new lib.carBody01("synched",0);
	this.body.name = "body";
	this.body.setTransform(-0.05,-51.6);

	this.instance = new lib.wheel("synched",0);
	this.instance.setTransform(47.5,-12.5);

	this.instance_1 = new lib.wheel("synched",0);
	this.instance_1.setTransform(-48.85,-12.5);

	this.instance_2 = new lib.shad1();
	this.instance_2.setTransform(11.15,0.45,1,1,0,0,0,66.9,5.1);
	this.instance_2.alpha = 0.6016;
	this.instance_2.compositeOperation = "multiply";

	this.instance_3 = new lib.shad2();
	this.instance_3.setTransform(17.85,0.85,1,1,0,0,0,73.6,7.4);
	this.instance_3.alpha = 0.3984;
	this.instance_3.compositeOperation = "multiply";

	this.instance_4 = new lib.shad3();
	this.instance_4.setTransform(26.25,-1.2,1,1,0,0,0,82,9.4);
	this.instance_4.alpha = 0.1992;
	this.instance_4.compositeOperation = "multiply";

	this.instance_5 = new lib.redglow();
	this.instance_5.setTransform(1.15,6.3,1,0.1452,0,0,0,75.4,10.3);
	this.instance_5.alpha = 0.5;
	this.instance_5.compositeOperation = "screen";

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_5},{t:this.instance_4},{t:this.instance_3},{t:this.instance_2},{t:this.instance_1},{t:this.instance},{t:this.body}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.car01, new cjs.Rectangle(-74.2,-94.2,182.5,120.9), null);


(lib.thing9 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// car
	this.body = new lib.carBody03("synched",0);
	this.body.name = "body";
	this.body.setTransform(-0.05,-51.6);

	this.instance = new lib.wheel("synched",0);
	this.instance.setTransform(47.5,-12.5);

	this.instance_1 = new lib.wheel("synched",0);
	this.instance_1.setTransform(-48.85,-12.5);

	this.instance_2 = new lib.shad1();
	this.instance_2.setTransform(11.15,0.45,1,1,0,0,0,66.9,5.1);
	this.instance_2.alpha = 0.6016;
	this.instance_2.compositeOperation = "multiply";

	this.instance_3 = new lib.shad2();
	this.instance_3.setTransform(17.85,0.85,1,1,0,0,0,73.6,7.4);
	this.instance_3.alpha = 0.3984;
	this.instance_3.compositeOperation = "multiply";

	this.instance_4 = new lib.shad3();
	this.instance_4.setTransform(26.25,-1.2,1,1,0,0,0,82,9.4);
	this.instance_4.alpha = 0.1992;
	this.instance_4.compositeOperation = "multiply";

	this.instance_5 = new lib.redglow();
	this.instance_5.setTransform(1.15,6.3,1,0.1452,0,0,0,75.4,10.3);
	this.instance_5.alpha = 0.5;
	this.instance_5.compositeOperation = "screen";

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_5},{t:this.instance_4},{t:this.instance_3},{t:this.instance_2},{t:this.instance_1},{t:this.instance},{t:this.body}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.thing9, new cjs.Rectangle(-74.2,-94.2,182.5,120.9), null);


(lib.thing8 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// car
	this.body = new lib.carBody02("synched",0);
	this.body.name = "body";
	this.body.setTransform(-0.05,-51.6);

	this.instance = new lib.wheel("synched",0);
	this.instance.setTransform(47.5,-12.5);

	this.instance_1 = new lib.wheel("synched",0);
	this.instance_1.setTransform(-48.85,-12.5);

	this.instance_2 = new lib.shad1();
	this.instance_2.setTransform(11.15,0.45,1,1,0,0,0,66.9,5.1);
	this.instance_2.alpha = 0.6016;
	this.instance_2.compositeOperation = "multiply";

	this.instance_3 = new lib.shad2();
	this.instance_3.setTransform(17.85,0.85,1,1,0,0,0,73.6,7.4);
	this.instance_3.alpha = 0.3984;
	this.instance_3.compositeOperation = "multiply";

	this.instance_4 = new lib.shad3();
	this.instance_4.setTransform(26.25,-1.2,1,1,0,0,0,82,9.4);
	this.instance_4.alpha = 0.1992;
	this.instance_4.compositeOperation = "multiply";

	this.instance_5 = new lib.redglow();
	this.instance_5.setTransform(1.15,6.3,1,0.1452,0,0,0,75.4,10.3);
	this.instance_5.alpha = 0.5;
	this.instance_5.compositeOperation = "screen";

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_5},{t:this.instance_4},{t:this.instance_3},{t:this.instance_2},{t:this.instance_1},{t:this.instance},{t:this.body}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.thing8, new cjs.Rectangle(-74.2,-94.2,182.5,120.9), null);


// stage content:
(lib.index = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	this.actionFrames = [0];
	this.isSingleFrame = false;
	// timeline functions:
	this.frame_0 = function() {
		if(this.isSingleFrame) {
			return;
		}
		if(this.totalFrames == 1) {
			this.isSingleFrame = true;
		}
		var self = this,
			WIDTH = lib.properties.width,
			HEIGHT = lib.properties.height,
			cacheScale = Math.max(window.devicePixelRatio, 1),
			animContDiv = document.getElementById("animation_container"),
			font1_Bree = "bree",
			defaultFontSize = 35,
			defaultTextWidth = textWidth = 215,
			textHeight = 0,
			lineSpacing = 0,
			wordSpacing = 5,
			textX,
			textY,
			prevTextX, prevTextY,
			textColor = "#ffffff",
			COLOR_GREY = "#505050",
			COLOR_PURPLE = "#949BFF",
			COLOR_GREEN_DARK = "#125C30",
			COLOR_GREEN_LIGHT = "#25DC71",
			COLOR_YELLOW = "#FFD33A",
			bubbleWidth = 944,
			bubbleHeight = 826,
			bubblePaddingX = 96,
			bubblePaddingY = 128,
			bubbleToX = self.bubble.x,
			bubbleToY = self.bubble.y,
			ctaFontSize = 9,
			ctaBgrColor = "#949BFF",
			ctaWidth,
			ctaHeight = 34,
			ctaPadding = 8,
			ctaToX = 24,
			ctaToY = 154 + 37,
			ctaReady = false,
			ctaArrow = 24 * self.arrow.scale,
			logoToX = self.logo.x + 150,
			textPos_LEFT = 229,
			textPos_TOP = 33,
			whiteWidth = WIDTH,
			whiteHeight = HEIGHT,
			whiteToX = -854,
			bubbleEffect = self.bubble.xtr,
			bubbleRed = self.bubble.children[0],
			bubbleGreen = self.bubble.children[1],
			bubbleWhite,
			bubbleBlack,
			BUBBLE = "green-black",
			BUBBLE_MIDDLE = "green",
			BUBBLE_EDGE = "black",
			AD_FINISHED = false,
			drg = false, 
			xDown = 0, 
			xUp = 0,
			yDown,
			yUp,
			startX,
			FRAME = "0",
			barWidth = 270,
			gameObj = { s: 0 };
			
		// DEFAULTS BEGIN
		self.stop();
		createjs.Ticker.timingMode = createjs.Ticker.RAF_SYNCHED;
		animContDiv.addEventListener("click", doClick, false);
		self.bubble.scale = 0.0;
		var whiteGrad = new cjs.MovieClip();
		setImage(whiteGrad, "gradient", 0, 0);
		whiteGrad.scale = 0.5;
		var whiteFull = new cjs.Shape();
		whiteFull.graphics.beginFill("#ffffff").drawRect(0, 0, WIDTH, HEIGHT);
		var grW = whiteGrad.children[0].children[0].image.width * whiteGrad.scale;
		whiteGrad.scaleX *= -1;
		whiteGrad.x = WIDTH + grW;
		self.white.addChild(whiteGrad, whiteFull);
		self.bubble.alpha = 0.0;
		self.white.x = 0;
		//self.white.y = -whiteHeight;
		self.cta.x = 0;
		self.cta.y = ctaToY;
		self.cta.scale = 1.294117647058824;
		self.images.x = WIDTH / 2;
		self.images.y = HEIGHT / 2;
		bubbleEffect.alpha = 0.0;
		self.arrow.visible = self.test.visible = false;
		self.white.cache(-5 - 5, -5, WIDTH + grW + 10, whiteHeight + 10, cacheScale);
		bubbleEffect.cache(-5, -5, 660, 660, cacheScale);
		self.logo.unive.cache(-5, -5, 130, 40, cacheScale * 2);
		self.logo.extra.cache(-5, -5, 130, 20, cacheScale * 2);
		self.game.visible = false;
		self.cover.alpha = self.cover.visible = 0;
		self.vei.alpha = self.vei.visible = 0;
		self.cover.x = self.cover2.x = WIDTH / 2;
		self.game.x = 670;
		self.nav.visible = false;
		//self.nav.x = WIDTH / 2;
		self.game.bg.cache(-500, -600, 800, 900, cacheScale);
		self.game.bg.tickEnabled = false;
		self.bubble2.visible = false;
		self.bubble2.x += 600;
		self.cover2.visible = false;
		self.handWrap.visible = false;
		self.fingers1.visible = false;
		// DEFAULTS END
		
		function doWake(anim_length) {
			if (AD_FINISHED) {
				if (anim_length == undefined) anim_length = 0;
				if (self.sleepMoment == undefined) self.sleepMoment = new Date();
				var newSleepMoment = new Date();
				newSleepMoment = new Date(newSleepMoment.getTime() + (anim_length * 1000));
				if (newSleepMoment >= self.sleepMoment) {
					gsap.killTweensOf(adFinished);
					gsap.killTweensOf(doSleep);
					doSleep();
					createjs.Ticker.addEventListener("tick", stage);
					gsap.ticker.wake();
					gsap.delayedCall(anim_length, doSleep);
					self.sleepMoment = newSleepMoment;
				}
			}
		}
		function doSleep() {
			createjs.Ticker.removeAllEventListeners("tick");
			gsap.ticker.sleep();
		}
		function getImage(name) {
			var images = comp.getImages();
			return images[name];
		}
		function setImage(clip, imgID, regX, regY) {
			if (regX == undefined) regX = 0.5;
			if (regY == undefined) regY = 0.5;
			var img = getImage(imgID);
			var bitmap = new cjs.Bitmap(img);
			if (bitmap == undefined || bitmap.image == undefined) {
				return false;
			} else {
				var mc = new cjs.MovieClip();
				clip.addChild(mc);
				bitmap.regX = bitmap.image.width * regX;
				bitmap.regY = bitmap.image.height * regY;
				mc.addChild(bitmap);
				//mc.cache(-bitmap.regX - 10, -bitmap.regY - 10, bitmap.image.width + 20, bitmap.image.height + 20, cacheScale);
				return { "width": bitmap.image.width, "height": bitmap.image.height }
			}
		}
		function isImageEmpty(image) {
			var theImage = getImage(image);
			if (theImage == undefined || theImage.width == 1 && theImage.height == 1) {
				return true;
			}
			return false;
		}
		function animateInCopy(copy, bubble) {
			//var copy = shot.copies;
			//var fontScale = shot.font_scale;
			var fontSize = Math.round(defaultFontSize * 1);
			var copies = [];
			var copyTemp = [];
			var isBubble = true;
			var text_color = textColor;
			var color1 = textColor, 
				color2 = COLOR_GREEN_DARK;
			textWidth = defaultTextWidth;
			if (self.shot == 2) {
				fontSize = 25;
				//textWidth = 270;
			}
			var d = 0.5;
			for (i = 0; i < copy.length; i++) {
				c = copy[i];
				var fontType = font1_Bree;
				var specialty = false;
				if (c.indexOf("_") > -1) {
					if (c.toLowerCase().indexOf("green_") > -1) {
						specialty = "green";
					}
					var k = c.indexOf("_") + 1;
					c = c.substring(k, c.length);
				}
				if (c.length > 0) {
					var fs = fontSize;
					var t = alignCopy(c, fs, fontType);
					var line = {
						isSpecial: specialty,
						lines: t,
						fontSize: fs
					};
					copies.push(line);
				}
			}
			var LINES = [];
			for (i = 0; i < copies.length; i++) {
				c = copies[i];
				var lns = c.lines;
				for (var j = 0; j < lns.length; j++) {
					var ln = lns[j];
					var obj = {
						line: ln,
						isSpecial: c.isSpecial,
						fontSize: c.fontSize
					}
					LINES.push(obj);
				}
			}
			var m = new cjs.MovieClip();
			self.texts.addChild(m);
			var ws = wordSpacing;
			//ws = Math.round(ws * fontScale);
			for (i = 0; i < LINES.length; i++) {
				t = new cjs.MovieClip();
				var ln_obj = LINES[i];
				var txt = ln_obj.line;
				fontType = font1_Bree;
				if (ln_obj.isSpecial == "green") {
					text_color = color2;
				} else {
					text_color = color1;
				}
				txt = txt.split(" ");
				var fs = ln_obj.fontSize;
				var prevX = 0;
				for (j = 0; j < txt.length; j++) {
					var tx = txt[j];
					var coll = text_color;
					if (tx.indexOf("^") > -1) {
						tx = tx.replace("^", "");
						coll = ln_obj.isSpecial == "green" ? color1 : color2;
					}
					var tf = new cjs.Text(tx, fs + "px '" + fontType + "'", coll);
					tf.textBaseline = "alphabetic";
					tf.y += fs - 4;
					var widt = tf.getBounds().width;
					if (j > 0) {
						tf.x = prevX;
					}
					prevX += Math.floor(widt) + ws;
					tf.cache(-10, -tf.y - 5, widt + 20, fs + 22, cacheScale * 1.5);
					tf.toX = tf.x;
					tf.toY = tf.y;
					tf.y = tf.toY + 30;
					tf.alpha = 0.0;
					t.addChild(tf);
					t.fs = fs;
					if (j == txt.length - 1) {
						t.textWidth = prevX - ws;
					}
				}
				t.lh = fs;
				if (i > 0) {
					var pre = m.children[(i - 1)];
					t.y = pre.y + pre.lh + lineSpacing;
				}
				m.addChild(t);
			}
		
			var s = -1;
			var tw = 0;
			for (i = 0; i < m.numChildren; i++) {
				var ch = m.children[i];
				for (j = 0; j < ch.numChildren; j++) {
					s++;
					t = ch.children[j];
					var del = d + s * 0.075;
					if (t.toY != undefined) {
						gsap.to(t, {duration: 1.0, y: t.toY, ease: "expo", delay: del});
						gsap.to(t, {duration: 1.0, alpha: 1.0, ease: "sine", delay: del});
					}
				}
				if (ch.textWidth > tw) {
					tw = ch.textWidth;
				}
			}
			var lst = m.children[(m.numChildren - 1)];
			textHeight = lst ? lst.y + lst.lh : 0;
			self.tw = tw;
			// HERE??
		
			d -= 0.2;
			var bscX = 290 / bubbleWidth;
			var bscY = 254 / bubbleHeight;
			textX = textPos_LEFT;
			textY = self.shot == 2 ? 86 : 62; // textPos_TOP;
			if (self.shot == 2) {
				//bscX = 332 / bubbleWidth;
				//bscY = 290 / bubbleHeight;
				//textX -= 10;
			}
			m.toX = textX;
			m.toY = textY;
			bubbleToX = 318 // textX + Math.round(tw / 2);
			bubbleToY = HEIGHT / 2 // textY + textHeight + bubblePaddingY / 2 - (bubbleHeight * bscY / 2);
			if (self.shot == 2) {
				//bubbleToX = 128
				//bubbleToY = 75
			}
			m.x = m.toX;
			m.y = m.toY;
			if (self.texts.numChildren > 0 && isBubble == true) {
				self.bubble.x = bubbleToX;
				self.bubble.y = bubbleToY;
				if (isBubble) {
					gsap.to(self.bubble, {duration: 0.5, alpha: 1.0, ease: "sine", delay: d});
				}
			} else {
				if (isBubble) {
					gsap.to(self.bubble, {duration: 0.5, alpha: 1.0, ease: "sine", delay: d});
					gsap.to(self.bubble, {duration: 1.1, x: bubbleToX, y: bubbleToY, ease: "expo.inOut", delay: d});
				}
				d += 0.55;
			}
			if (isBubble) {
				var eaz = "elastic.out(1.0, 1.0)";
				var del = d;
				gsap.to(self.bubble, {duration: 1.1, scaleX: bscX, scaleY: bscY, ease: eaz, delay: del});
				var initAlph = 0.45, toAlph = 0.1;
				re = bubbleEffect;
				if (self.texts.numChildren > 1) {
					gsap.killTweensOf(re);
					gsap.to(re, {duration: 0.5, alpha: 0, ease: "sine", delay: d - 0.6, onComplete: function() {
						bubbleEffect.rotation = 350;
					}});
				} else {
					re.rotation = 350;
				}
				gsap.to(re, {duration: 1.0, alpha: initAlph, delay: d});
				gsap.to(re, {duration: 3.0, rotation: 60, ease: "none", delay: d});
				gsap.to(re, {duration: 1.5, alpha: toAlph, ease: "none", delay: d + 1.0});
			}
		}
		function customCopy(copy, fontSize, fontType, m, color, maxWidth, toCenter, d, yy) {
			var c = alignCopy(copy, fontSize, fontType, maxWidth),
				ls = 2,
				fs = fontSize,
				lh = fs + ls,
				leng = 0.9,
				center = false;
			if (d == undefined) d = 0;
			if (d == "none") leng = 0;
			if (toCenter != undefined && toCenter == true) center = true;
			if (yy == undefined) yy = 0;
			m.widt = 0;
			for (var i = 0; i < c.length; i++) {
				var l = c[i];
				var tf = new cjs.Text(l, fs + "px '" + fontType + "'", color);
				tf.textBaseline = "alphabetic";
				var widt = Math.round(tf.getBounds().width);
				if (l.split(" ").length == 1 && widt > maxWidth) {
					var toSc = maxWidth / widt;
					fs = Math.round(fs * toSc);
					tf.font = fs  + "px '" + fontType + "'";
					widt = Math.round(tf.getBounds().width);
				}
				var cacheStartX = -5;
				if (center) {
					tf.textAlign = "center";
					tf.x = maxWidth / 2;
					cacheStartX -= widt / 2;
				}
				tf.cache(cacheStartX, -fs - 5, widt + 10, fs + 14, cacheScale * 1.5);
				m.addChild(tf);
				tf.toY = yy + fontSize - 3 + i * lh;
				tf.y = tf.toY + 30;
				tf.alpha = 0;
				gsap.to(tf, {duration: leng, y: tf.toY, ease: "expo", delay: d + i * 0.075});
				gsap.to(tf, {duration: leng == 0 ? 0 : leng - 0.1, alpha: 1.0, delay: d + i * 0.075});
				if (widt > m.widt) m.widt = widt;
			}
			m.hei = m.numChildren * lh - ls;
		}
		function adFinished() {
			if (!AD_FINISHED) {
				console.log("AD FINISHED!");
				AD_FINISHED = true;
				doWake();
			}
		}
		function addBorder(thickness, color) {
			if (thickness == undefined) thickness = 1;
			if (color == undefined) color = "#000000";
			var brd_t = new cjs.Shape();
			brd_t.graphics.beginFill(color).drawRect(-10, 0, WIDTH + 20, thickness);
			var brd_tr = new cjs.Shape();
			brd_tr.graphics.beginFill(color).drawRect(WIDTH - thickness, -10, thickness, HEIGHT + 20);
			var brd_b = new cjs.Shape();
			brd_b.graphics.beginFill(color).drawRect(-10, HEIGHT - thickness, WIDTH + 20, thickness);
			var brd_tl = new cjs.Shape();
			brd_tl.graphics.beginFill(color).drawRect(0, -10, thickness, HEIGHT + 20);
			brd_t.cache(-10, 0, WIDTH + 20, thickness, cacheScale);
			brd_tr.cache(WIDTH - thickness, -10, thickness, HEIGHT + 20, cacheScale);
			brd_b.cache(-10, HEIGHT - thickness, WIDTH + 20, thickness, cacheScale);
			brd_tl.cache(0, -10, thickness, HEIGHT + 20, cacheScale);
			brd_t.name = "bordertop";
			brd_tr.name = "bordertopright";
			brd_b.name = "borderbottom";
			brd_tl.name = "bordertopleft";
			self.addChild(brd_t, brd_tr, brd_b, brd_tl);
		}
		function alignCopy(copy, fontSize, fontToUse, toWidth) {
			if (toWidth == undefined) toWidth = textWidth;
			var testField = self.test;
			testField.font = fontSize + "px '" + fontToUse + "'";
			testField.lineWidth = toWidth;
			testField.lineHeight = fontSize;
			var s = copy.split(" ");
			testField.text = "";
			var totalH = testField.getMeasuredHeight();
			var lines = [""];
			var words = [];
			var lineID = 0;
			for (var i = 0; i < s.length; i++) {
				var t = s[i];
				if (t != "") {
					if (t == "\n") {
						words.push("\n");
					} else if (t.indexOf("\n") > -1) {
						var k = t.split("\n");
						for (var j = 0; j < k.length; j++) {
							var l = k[j];
							if (l.length > 0) {
								words.push(l);
								if (j < k.length - 1) {
									words.push("\n");
								}
							}
						}
					} else {
						words.push(t);
					}
				}
			}
			if (words[words.length - 1] == "\n") {
				words.pop();
			}
			for (i = 0; i < words.length; i++) {
				var toStr = words[i];
				if (i > 0) {
					toStr = " " + toStr;
				}
				testField.text += toStr;
				if (testField.getMeasuredHeight() > totalH) {
					lines[lineID] = lines[lineID].trim();
					totalH = testField.getMeasuredHeight();
					lineID++;
					lines[lineID] = toStr.trim();
				} else {
					lines[lineID] += toStr;
					lines[lineID] = lines[lineID].trim();
				}
			}
			if (lines.length == 1 && lines[0].length == 0) lines.pop();
			testField.text = "";
			return lines;
		}
		function animateInImage(image) {
			var d = 0.0;
			var img = image;
			var oldURL = "000";
			if (self.images.numChildren > 0) {
				oldURL = self.images.children[(self.images.numChildren - 1)].URL;
			}
			var newURL = getImage(img).src;
			if (oldURL != newURL) {
				var cont = new cjs.MovieClip();
				var im = new cjs.MovieClip();
				cont.addChild(im);
				cont.URL = newURL;
				setImage(im, img);
				self.images.addChild(cont);
				cont.scale = 0.55;
			}
			var eaz = "expo";
			var wToX = whiteToX;
			if (cont != undefined) {
				gsap.to(cont, {duration: 4.5, scale: 0.5, ease: "sine", delay: d});
			}
			gsap.to(self.white, {duration: 1.2, x: wToX, ease: eaz, delay: d + 0.2});
		}
		function animateInCta(shot) {
			var cta = new cjs.MovieClip();
			var cont = new cjs.MovieClip();
			var t = new cjs.MovieClip();
			var fontSize = ctaFontSize;
			var tf = new lib.ctacopy();
			var widt = 86;
			t.addChild(tf);
			t.x = ctaPadding;
			t.y = 8;
			t.cache(-5, -5, widt + 10, ctaHeight + 10, cacheScale * 2.0);
			ctaWidth = Math.round(widt + ctaPadding * 4 + ctaArrow);
			var toX = 650 + 19 // ctaToX + ctaWidth / 2;
			var b = new cjs.Shape();
			rou = 3;
			ctaBgrColor = COLOR_PURPLE;
			b.graphics.beginFill(ctaBgrColor).drawRoundRect(0, 0, ctaWidth, ctaHeight, rou);
			b.shadow = new cjs.Shadow("rgba(0, 0, 0, 0.3)", 0, 3 * cacheScale, 6 * cacheScale);
			var cc = new lib.cta_circle();
			cc.x = t.x + widt + ctaPadding;
			cc.x += ctaPadding;
			cc.toX = cc.x;
			cc.y = (ctaHeight - ctaArrow) / 2;
			cc.scale = self.arrow.scale;
			cont.addChild(b, t, cc);
			cta.addChild(cont);
			self.cta.addChild(cta);
			self.cta.arr = cc.arrow;
			cont.x = -ctaWidth / 2;
			//cont.y = -ctaHeight / 2;
			cc.children[0].cache(-20, -20, 40, 40, cacheScale * 2.0);
			cc.arrow.cache(-5, -5, 25, 20, cacheScale * 2.0);
			var msk = new cjs.Shape();
			msk.graphics.beginFill("#ff0000").drawRoundRect(-ctaWidth / 2 - 10, -10, ctaWidth + 20, ctaHeight + 20, rou);
			cont.mask = msk;
			ctaReady = false;
			
			var d = 1.2;
			//toX = WIDTH / 2;
			cta.x = toX;
			msk.x -= ctaWidth + 20;
			var arToX = cc.x;
			cc.x = ((ctaArrow + ctaPadding * 2) - ctaArrow) / 2;
			gsap.to(msk, {duration: 0.5, x: "+=" + ((ctaArrow + ctaPadding * 2) + 10), ease: "expo", delay: d});
			gsap.from(cc, {duration: 0.8, scale: 0.0, x: "+=10", y: "+=10", ease: "elastic.out(1.0, 1.0)", delay: d});
			gsap.to(msk, {duration: 1.0, x: "+=" + ((ctaWidth - (ctaArrow + ctaPadding * 2)) + 10), ease: "expo.inOut", delay: d + 0.5});
			gsap.to(cc, {duration: 1.0, x: arToX, ease: "expo.inOut", delay: d + 0.525});
			t.alpha = 0.0;
			gsap.to(t, {duration: 0.3, alpha: 1.0, delay: d + 1.0});
			
			d += 0.7;
			gsap.delayedCall(d + 0.8, function() { 
				ctaReady = true;
				self.onMouseOver(); 
			});
			gsap.delayedCall(d + 1.5, self.onMouseOut);
			gsap.delayedCall(d + 2.2, self.onMouseOver);
			gsap.delayedCall(d + 2.9, self.onMouseOut);
		}
		self.onMouseOver = function(evt) {
			if (self.cta.numChildren > 0 && ctaReady) {
				var current = self.cta.children[self.cta.numChildren - 1].children[0];
				//var bg = current.children[0];
				var arr = current.children[2];
				//gsap.to(bg, {duration: 0.4, alpha: 0.7});
				gsap.to(arr, {duration: 0.6, x: arr.toX - 8, ease: "expo"});
			}
			doWake(0.7);
		}
		self.onMouseOut = function(evt) {
			if (self.cta.numChildren > 0 && ctaReady) {
				var current = self.cta.children[self.cta.numChildren - 1].children[0];
				//var bg = current.children[0];
				var arr = current.children[2];
				//gsap.to(bg, {duration: 0.5, alpha: 1.0});
				gsap.to(arr, {duration: 0.6, x: arr.toX, ease: "expo"});
			}
			doWake(0.6);
		}
		// ROGIER START
		gsap.registerPlugin(ExpoScaleEase);
		var game = self.game,
			traffic = game.traffic,
			stripes = game.stripes,
			trees = game.trees,
			points = [15,10,-20,-5,-10,-15,-15,-10,-20],
			nature = ["grass1","grass2","grass3","grass4","tree1","tree2","bush1","bush2","tree3","bush3","nul","nul","nul","deer"],
			car = new lib.car01(),
			bubble2 = new lib.unibol2(),
			lane = 0,
			lane2 = 0,
			old = {seed:"nul",side:1,lane:9,val:-1,car:0,bonus:0},
			myScore = 0,
			GAME_LENGTH = 40,
			INTERACTION = false,
			GAME_FINISHED = false,
			prevLane = -2;
		//self.bubble2 = bubble2;
		gsap.registerEase("myEase", function(progress) {
		    return 2 * (0.5 - Math.abs(progress - 0.5)) * Math.sin(progress * 15.7);
		});
		car.regY = -150;
		car.slip = 0;
		traffic.addChild(car);
		/*
		self.bubble2.toScale = 172 / 252;
		self.bubble2.x = -75;
		self.bubble2.y = -120;
		self.bubble2.regX = 252 / 2;
		self.bubble2.regY = 220 / 2;
		*/
		self.bubble2.score.textBaseline = "alphabetic";
		self.bubble2.score.y += 125;
		//self.bubble22.score.textBaseline = "alphabetic";
		//self.bubble22.score.y += 125;
		self.bubble2.scale = 0;
		function kDown(e) {
			steer((e.keyCode == 37 ? -1 : 0) + (e.keyCode == 39 ? 1 : 0));
		}
		function steer(d) {
			gsap.killTweensOf(automaticFinish);
			if (car.slip > 0.5) return;
		    var lane3 = Math.sign(lane + d);
			if (lane != lane3) {
				lane = lane3;
				gsap.to(car, {duration: 0.6, ease: "expo", x: 200 * lane});
				gsap.to(car.body, {duration: 0.2, rotation: d * 5, overwrite: true})
			    gsap.to(car.body, {duration: 0.5, rotation: 0, delay: 0.2});
				//gsap.to(game, {duration: 0.8, ease: "expo", x: WIDTH / 2 - lane * 100});
				//gsap.to(self.bubble2, {duration: 0.8, ease: "expo", x: -75 + lane * 100});
				if (car.message) {
					var messageToX = 60;
					if (lane == 1) messageToX = -200;
					gsap.to(car.message, {duration: 0.7, ease: "expo", x: messageToX});
					gsap.to(car.message.arrow, {duration: 0.7, ease: "expo", /*scaleX: messageToX < 0 ? -1 : 1,*/ x: messageToX < 0 ? 135 : -6});
				}
			    gsap.delayedCall(0.2, function() { lane2 = lane; });
			}
		}
		function demo() {
			steer(lane == 0 ? Math.sign(Math.random() - 0.5) : lane * -1);	
			gsap.delayedCall(1.0 + Math.random() * 2, demo);
		}
		for (let i = 0; i < 14; i++) {
			var stripe = new lib.stripes();
			stripe.scale = Math.pow(1.25, i - 10.5);
		    stripes.addChild(stripe);
		}
		function generate(){
			const g = new cjs.Container();
			g.regY = -150;
			g.scale = 13 / 150;
			return g;
		}
		function drive(){
			var val = gsap.utils.random(0, points.length, 1);
			const iscar = val > points.length-2;
			if(val<2){old.bonus = val = (old.bonus +1)%2}
			const lane = iscar?1: Math.floor(Math.random()*(val<2?3:2.5))-1;
			if ((lane != old.lane && val != old.val)||iscar||val<2){
				const thing = generate();
				thing.lane = old.lane = lane;
				thing.regX=-200*thing.lane;
				thing.val = old.val = val;	
				const kid = eval("new lib.thing" + (iscar?points.length-old.car:val)+"()");
				if(iscar) old.car = (old.car + 1) % 2;
				if (val==4 || val ==5){
				 kid.skewX=15-lane*45
				 kid.x = lane*35	
				}
				if (val>5 && val<8  && Math.random()<0.5){kid.mirror.scaleX = -1;}
				thing.addChild(kid);	
				traffic.addChild(thing);
				traffic.setChildIndex(thing,0);	
				gsap.from(kid,0.5,{scale:0, ease:Back.easeOut});
				gsap.to(thing,6,{scale:4,onComplete: function() {passed(thing)},ease:ExpoScaleEase.config(0.5, 4, Circ.easeIn)});
				gsap.delayedCall(5, test,[thing,kid]);
			}else{
			 old.lane = 9	
			}
			if (!GAME_FINISHED) gsap.delayedCall("random(0.7,1.4)", drive);
		}
		function envo(d=0){
			const thing = generate();
			thing.val = Math.floor(Math.random()*(nature.length-0.7))
		    var seed = nature[thing.val], side = (old.seed == seed && seed != "nul")? old.side*-1:(Math.random()<0.5?1:-1)
			thing.regX= 800*side
		    old.seed=seed;
			old.side=side
			var kid = eval("new lib." + nature[thing.val]+"()")
			thing.addChild(kid);
		    kid.scaleX=(Math.random()<0.5?2:-2)
			kid.scaleY=2
		    kid.x = (Math.random()-0.5)*(thing.val<4?6:3)*100 
			trees.addChild(thing);
			trees.setChildIndex(thing,0)	
			gsap.from(kid,0.5,{scaleX:0,scaleY:0, ease:Back.easeOut,delay:d/12})
			const tree = gsap.to(thing,6,{scale:4,ease:ExpoScaleEase.config(0.5, 4, Circ.easeIn)})
		    if(d>0)tree.seek(d);
			if (!GAME_FINISHED) gsap.delayedCall(4-d, burn,[thing]);
		}
		function burn(thing){
			gsap.killTweensOf(thing);	
			trees.removeChild(thing);
			envo(0)	
		}
		gsap.registerEffect({
			name:"counter",
			extendTimeline:true,
			defaults:{end:0,duration:0.5,ease:"power1",increment:1,prefix:""},
			effect: (targets, config) => {
				let tl = gsap.timeline()
				tl.to(targets, {duration:config.duration, text:config.end, modifiers:{
					text:function(text){ return config.prefix + gsap.utils.snap(config.increment, text).toString()}
				}, ease:config.ease}, 0)
				return tl
			}
		})
		function test(thing,kid){
		    var point = points[Math.min(thing.val,points.length-1)]
			if(thing.lane==lane || (thing.lane==lane2 && point < 0)){
				gsap.killTweensOf(thing);	
				const bubble = new lib.bubble()
				thing.addChild(bubble)
				gsap.from(bubble,0.3,{scale:0})
				bubble.y=-120
				bubble.x= thing.lane>0?-50:50
				
				if (point<0){bubble.txt.color = "#FC585D"
					var	squares = new lib.red()
					squares.scale=1.1
					car.slip = 1
					gsap.to(car,0.5,{slip:0,onUpdate: function(){car.body.rotation=car.slip*5*Math.sin(car.slip*22)}})
				}else{
					var	squares = new lib.green()
					squares.scale=1.2
				}
			    thing.addChild(squares)
			    thing.setChildIndex(squares,0)
		        reds = squares.children.filter(kid =>kid.y>0);
				gsap.from(reds, { delay:-0.1,duration: 0.6,scaleY:0,ease: "power4.out", stagger: {amount: 0.3,  from: "random"  }});
			    gsap.to(reds, { duration: 0.4,scaleY:0,delay:0.4,ease: "power4.in", stagger: {amount: 0.4,  from: "random"  }});
		        squares.alpha = 0.6 //squares.compositeOperation = (point<0)?"hard-light":"overlay";
			    gsap.to(squares,0.6,{alpha:0,delay:0.6,ease: "power2.in"})
			    let count = gsap.timeline();
			    count.counter(bubble.txt, {end:point, prefix:(point>0?"+":""), duration:0.6})
			    myScore += point;
			    gsap.to(bubble,0.7,{scale:0,ease: Back.easeIn,delay:0.5,onComplete: function() {passed(thing)}})
				let tl = gsap.timeline(); 
			    gsap.to(kid,1,{alpha:0,ease:Linear.easeNone})
				tl.to(kid,0.2,{scale:1.2,ease: "expo.out"})		
				tl.to(kid,0.5,{scale:0,ease: "power2.in"})
			} else {
				if (point<0) myScore += -5*Math.ceil(point/10);
				if(kid.skewX == 0 && thing.lane==0) gsap.to(thing,1,{alpha:0,ease: (thing.val==3?Linear.easeNone:"power1.in")})
				gsap.delayedCall(0.2, function(th) { traffic.setChildIndex(th, traffic.getChildIndex(car)); }, [thing]);
			}
			if (!GAME_FINISHED) {
				let score = gsap.timeline();
				score.counter(self.bubble2.score, {end:myScore, duration:0.6})
				if(self.bubble2.score.scale == 1) {
					score.to(self.bubble2.score,0.1,{scale:1.2})
					score.to(self.bubble2.score,0.5,{scale:0.95})
					score.to(self.bubble2.score,1,{scale:1, ease:Expo.easeOut}) 	
				}   
			}
		}
		function passed(thing) {
			gsap.killTweensOf(thing);
			traffic.removeChild(thing);
		}
		//
		function animateInCreative() {
			addBorder();
			
			var d = 0.05;
			gsap.to(self.logo, {duration: 1.0, x: logoToX, ease: "expo", delay: d + 0.3});
			gsap.delayedCall(d, animateInImage, ["bgr1"]);
			gsap.delayedCall(d, animateInCopy, [["green_Veilig op", "green_weg. ^Wat", "doe jij?"]]);
		
			d += 2.6; // 3.0
			gsap.delayedCall(d, animateOutPreviousCopies, ["all", 0]);
			gsap.to(self.white, {duration: 1.0, x: whiteToX + 125, ease: "expo.inOut", delay: d});
		
			d += 0.4;
			for (let i = 1; i < 15; i++) {
				gsap.delayedCall(d, envo, [(4-i*2/7)]);
			}
			gsap.to(stripes, {duration: 0.34, scale: 1.25, repeat: -1, ease: "none", delay: d});
			gsap.to(car.body, {duration: 0.12, y: "+=1", repeat: -1, yoyo: true, ease: "sine.inOut", delay: d});
			gsap.from(self.game.bg, {duration: 0.6, alpha: 0, ease: "sine", onStart: function() { self.game.visible = true; }, onComplete: function() {
				self.texts.removeAllChildren();
				self.images.removeAllChildren();
				self.bubble.scale = 0;
			}, delay: d});
		
			d += 0.0;
			gsap.to(self.cover, {duration: 0.6, alpha: 1.0, onStart: function() { self.cover.visible = true; }, delay: d});
		
			d += 0.2;
			gsap.to(self.vei, {duration: 0.3, alpha: 1.0, onStart: function() { self.vei.visible = true; }, delay: d});
			gsap.from(self.vei, {duration: 0.6, scale: 1.4, ease: "elastic.out(1.0, 0.9)", delay: d});
			gsap.from([game.cl1, game.cl2, game.cl0], {duration: 0.9, x: -200, ease: "elastic.out(1.0, 1.0)", stagger: 0.15, delay: d});
			gsap.from([game.cl3, game.sun, game.cl4], {duration: 1.2, x: 600, ease: "elastic.out(0.5, 0.8)", stagger: 0.15, delay: d + 0.1});
		
			gsap.to([self.game.bg, self.game.stripes, self.game.trees], {duration: 1.0, y: 300, ease: "expo", delay: d + 0.0});
			gsap.to(self.game.traffic, {duration: 1.2, y: 300, ease: "expo", delay: d + 0.1, onStart: function() { FRAME = "1"; } });
		
			d += 0.6;
			gsap.to(self.vei, {duration: 0.7, scale: 170 / 560, y: 58, ease: "expo.inOut", delay: d});	
				
			d += 0.3;
			var m = new cjs.MovieClip();
			self.copy1 = m;
			self.addChild(m);
			m.x = 492 + 35;
			m.y = 120;
			gsap.delayedCall(d, customCopy, ["Ben jij je bewust van de risico's in het verkeer?", 26, font1_Bree, m, "#ffffff", 280, true]);
		
			d += 0.3;
			m = new cjs.MovieClip();
			self.cta1 = m;
			var p = new cjs.Shape();
			p.graphics.beginFill(COLOR_PURPLE).drawRoundRect(0, 0, 150, 48, 8);
			m.addChild(p);
			self.addChild(m);
			m.x = 620 + 50;
			m.y = 192 + 12 + 12;
			m.regX = 75;
			m.regY = 24;
			m.scale = 0.8;
			gsap.from(m, {duration: 0.8, alpha: 0, scale: 0, ease: "elastic.out(1.0, 0.9)", delay: d});
			customCopy("start", 30, font1_Bree, m, "#ffffff", 150, true, "none", 6);
		
			gsap.to(m, {duration: 0.4, scale: 0.8 * 1.15, ease: "elastic.out(1.0, 0.9)", delay: d + 0.7});
			gsap.to(m, {duration: 0.6, scale: 0.8 * 1.0, ease: "elastic.out(1.0, 0.9)", delay: d + 1.4});
		
			d += 2.0;
			gsap.delayedCall(d, gameStart);
		}
		function animateOutPreviousCopies(removeAllCopies, d) {
			if (d == undefined) {
				d = 0;
			}
			var outtime = 0.4;
			var step = 0.04;
			var removeTill = self.texts.numChildren - 1;
			if (removeAllCopies != undefined && removeAllCopies == "all") {
				removeTill++;
				var del = d + (removeTill + 2) * 0.05;
				gsap.to(self.bubble, {duration: 0.3, scale: 0, ease: "expo.in", delay: del});
				//gsap.to(self.bubble, {duration: 0.4, alpha: 0.5, delay: del});
				outtime = 0.4;
			}
			for (var i = 0; i < removeTill; i++) {
				var m = self.texts.children[i];
				for (var j = 0; j < m.numChildren; j++) {
					var l = m.children[j];
					var isLast = false;
					if (j == m.numChildren - 1) {
						isLast = true;
					}
					var del = d + j * step;
					//gsap.to(l, {duration: outtime, y: "-=" + defaultFontSize, ease: "expo.in", delay: del});
					gsap.to(l, {duration: outtime, alpha: 0.0, delay: del, onCompleteParams: [isLast, m], onComplete: function(trueFalse, container) {
						if (trueFalse == true) {
							self.texts.removeChild(container);
						}
					} });
				}
			}
		}
		function doClick(evt) {
			if (FRAME == "0") {
				doExit();
			} else if (FRAME == "1" && window.gameStarted == undefined) {
				console.log("START GAME")
				gameStart();
			} else if (FRAME == "2") {
				doExit();
			}
		}
		function doExit() {
			var clickT;
			if (FRAME == "0") {
				clickT = window.clickTag;
			} else { // = 2
				clickT = window.clickTag2;
			}
			window.open(clickT, "_blank");
			console.log("EXIT");
		}
		function doMessage(id) {
			var m = new lib.purple();
			car.addChild(m);
			car.message = m;
			if (self.messageID == undefined) self.messageID = gsap.utils.random(0, 2, 1);
			m.copy.gotoAndStop((id * 3 + self.messageID));
			m.x = 60;
			if (lane == 1) {
				car.message.arrow.x = 135;
				//car.message.arrow.scaleX = -1;
				m.x = -200;
			}
			m.y = -75;
			m.copy.cache(0, 0, 150, 130, cacheScale * 1.5);
			m.scale = 0;
			gsap.to(m, {duration: 0.8, scale: 0.8, ease: "elastic.out(1.1, 0.8)"});
			gsap.to(m, {duration: 0.4, scale: 0, ease: "expo.in", delay: 4.0, onCompleteParams: [m], onComplete: function(mc) {
				car.removeChild(mc);
			} });
		}
		function gameStart() {
			if (window.gameStarted) return;
			var d = 0.0;
			
			var m1 = new cjs.MovieClip(),
				m2 = new cjs.MovieClip(),
				help = { s: gameObj.s },
				greenWidth = barWidth - 6;
			self.bar.addChild(m1, m2);
			m2.x = m2.y = 3;
			for (var i = 0; i < 3; i++) {
				var m3 = new cjs.MovieClip(),
					circ = new cjs.Shape();
				self.bar.addChild(m3);
				m3.addChild(circ);
				circ.graphics.beginFill(COLOR_PURPLE).drawCircle(0, 0, 5);
				m3.y = 7;
				m3.x = Math.round((i + 1) * greenWidth / 4) + 3;
				m3.scale = 0;
				var del = (GAME_LENGTH / greenWidth) * m3.x;
				gsap.to(m3, {duration: 0.6, scale: 1.0, ease: "elastic.out(1.0, 0.8)", delay: d + 0.5 + i * 0.1});
				gsap.to(m3, {duration: 0.3, scale: 1.4, delay: del});
				gsap.to(m3, {duration: 0.6, scale: 1.0, ease: "elastic.out(1.0, 0.4)", delay: del + 0.35});
				gsap.delayedCall(del, doMessage, [i]);
			}
			
			window.gameStarted = true;
			gsap.killTweensOf(gameStart);
			document.addEventListener("keydown", kDown);
			unbindSteering = bindDrivingControls(animContDiv, steer, steerX);
			
			gsap.killTweensOf([self.cta1, self.copy1]);
			gsap.to(self.cta1, {duration: 0.3, scale: 0, ease: "expo.in", delay: d});
			gsap.to(self.copy1, {duration: 0.5, alpha: 0, delay: d});
			gsap.to(self.cover, {duration: 0.5, alpha: 0.0, ease: "sine", delay: d + 0.2});
			gsap.to(self.vei, {duration: 0.8, scale: 124 / 560, x: 898, ease: "expo.inOut", y: 42, delay: d});
			gsap.to(help, {duration: 0.8, s: barWidth, onUpdate: drawLine, ease: "expo.inOut", onUpdateParams: [m1, "#ffffff", help], delay: d});
			gsap.from(m1, {duration: 0.7, alpha: 0, delay: d});
		
			d += 0.4;
			gsap.to(self.bubble2, {duration: 0.6, scale: 252 / 252, onStart: function() { self.bubble2.visible = true }, ease: "elastic.out(1.0, 1.0)", delay: d});
			
			d += 0.0;
			gsap.from(self.nav, {duration: 0.7, alpha: 0.0, onStart: function() { self.nav.visible = true; }, delay: d});
			drive();
			gsap.delayedCall(GAME_LENGTH, gameFinish);
			gsap.to(gameObj, {duration: GAME_LENGTH, s: greenWidth, onUpdate: drawLine, onUpdateParams: [m2, COLOR_GREEN_LIGHT, gameObj], ease: "none", delay: d});
			gsap.from(m2, {duration: 0.8, alpha: 0, delay: d});
			gsap.delayedCall(GAME_LENGTH / 2 - 5, automaticFinish);
		}
		function automaticFinish() {
			gsap.killTweensOf(gameFinish);
			gameFinish();
		}
		function drawLine(m, color, obj) {
			var hei = 14;
			if (color == COLOR_GREEN_LIGHT) hei = 8;
			var rou = hei / 2;
			if (obj.s < rou) rou = obj.s / 2;
			m.removeAllChildren();
			var gr = new cjs.Shape();
			gr.graphics.beginFill(color).drawRoundRect(0, 0, obj.s, hei, rou);
			m.addChild(gr);
		}
		function gameFinish() {
			exportRoot.cover.children[0].graphics._fill.style = "rgba(0, 0, 0, 0.6)"
			document.removeEventListener("keydown", kDown);
			unbindSteering();
			FRAME = "2";
			GAME_FINISHED = true;
			// kill them all begin
			if (car.message) {
				gsap.killTweensOf(car.message);
				gsap.to(car.message, {duration: 0.4, scale: 0, ease: "expo.in", delay: 4.0, onCompleteParams: [car.message], onComplete: function(mc) {
					car.removeChild(mc);
				} });
			}
			for (var i = 0; i < traffic.numChildren; i++) {
				var c = traffic.children[i];
				if (c != car) {
					gsap.killTweensOf(c);
					gsap.to(c, {duration: 0.3, alpha: 0, onCompleteParams: [c], onComplete: function(mc) { traffic.removeChild(mc); } });
				}
			}
			gsap.killTweensOf([drive, test]);
			// kill them all end
		
			var d = 0.0;
			gsap.to(self.nav, {duration: 0.3, alpha: 0.0, onComplete: function() { self.nav.visible = false; }, delay: d});
		
			d += 0.1;
			gsap.to(self.cover, {duration: 0.6, alpha: 1.0, ease: "sine", delay: d});
			gsap.to(self.vei, {duration: 0.8, scale: 180 / 560, ease: "expo.inOut", x: 670, y: 62, delay: d});
			//self.bubble22.score.text = self.bubble2.score.text;
			//gsap.to(self.bubble22, {duration: 1.0, scale: 226 / 252, y: 287, onStart: function() { self.bubble2.visible = false; self.bubble22.visible = true; }, ease: "expo.inOut", x: WIDTH / 2, delay: d});
		
			d += 0.3;
			var m = new cjs.MovieClip();
			self.addChild(m);
			m.x = 620 + 50 - 175;
			m.y = 162;
			self.copy2 = m;
			var endcopy = "Perfect!\nJe bent veilig op weg."
			if (myScore < 75) {
				endcopy = "Helaas!\nRijd jij normaal veiliger?";
				self.st1.alpha = self.st2.alpha = 0.5;
			} else if (myScore >= 75 && myScore <= 180) {
				endcopy = endcopy.replace("Perfect", "Goed gedaan"); // ???
				self.st2.alpha = 0.5;
			}
			gsap.delayedCall(d, customCopy, [endcopy, 30, font1_Bree, m, "#ffffff", 350, true, d]);
			self.st0.y += 200;
			self.st1.y += 200;
			self.st2.y += 200;
			gsap.from([self.st0, self.st1, self.st2], {duration: 0.7, scale: 0, ease: "elastic.out(1.5, 0.75)", stagger: 0.15, delay: d});
			gsap.from([self.st0, self.st1, self.st2], {duration: 0.8, rotation: Math.random() * 90 - 45, ease: "expo", stagger: 0.2, delay: d});
				
			d += 3.0;
			gsap.delayedCall(d, doEndFrame);
		}
		function doEndFrame() {
			var d = 0.0;
			animContDiv.addEventListener("mouseover", self.onMouseOver, false);
			animContDiv.addEventListener("mouseout", self.onMouseOut, false);
			gsap.killTweensOf([stripes, car.body]);
			gsap.to(self.copy2, {duration: 0.4, alpha: 0, delay: d});
			gsap.from(self.cover2, {duration: 0.6, alpha: 0.0, onStart: function() { self.cover2.visible = true; }, onComplete: function() { self.bubble2.visible = self.game.visible = false; self.vei.visible = false; self.bar.removeAllChildren(); }, delay: d});
			self.setChildIndex(self.cta, self.numChildren - 1);
			self.setChildIndex(self.texts, self.numChildren - 2);
			self.setChildIndex(self.bubble, self.numChildren - 3);
			self.setChildIndex(self.logo, self.numChildren - 4);
			//self.setChildIndex(self.white, self.numChildren - 10);
			//self.setChildIndex(self.images, self.numChildren - 13);
		
			//self.white.y = HEIGHT;
			//self.logo.x = logoToY + 100;
			//gsap.to(self.white, {duration: 1.2, y: whiteToY, ease: "expo", delay: d + 0.3});
			//gsap.to(self.logo, {duration: 1.0, y: logoToY, ease: "expo", delay: d + 0.3});
			gsap.delayedCall(d, animateInCta);
		
			d += 0.2;
			self.shot = 2;
			gsap.from(self.handWrap, {duration: 1.0, rotation: 30, x:"+=30", y:"+=300", scale:0.95, ease: "expo", onStart: function() { self.handWrap.visible = true; }, onComplete:function(){self.handWrap.hand.play()}, delay: d});
			gsap.from(self.handWrap.hand, {duration: 4.5, rotation: 3, x:"+=5", y:"+=5", scale:0.95, ease: "sine.inOut", delay: d});
			gsap.delayedCall(d, animateInCopy, [["green_Ontvang tot", "green_10% korting ^op ^je", "autoverzekering"]]);
		
			gsap.from(self.fingers1.children, {duration:0.6, scale:0, stagger:0.2, onStart: function() { self.fingers1.visible = true; }, delay: d+0.4});
			gsap.to(self.fingers1.children, {duration:1.0, y:-300, alpha:0, ease:"circ.in", stagger:0.2, delay: d+0.3});
		
			d += 0.5;
			gsap.to(self.fingers.children, {duration:"random(0.9, 1.3, 0.1)", rotation:"random(-30, 30, 5)", scale:"random(0.3, 0.5, 0.05)", ease: "sine.inOut", repeat:2, yoyo:true, delay: d});
			gsap.to(self.fingers.children, {duration:2.0, alpha:1, y:"-=300", ease: "expo", stagger:0.05, delay: d});
			//gsap.to(self.fingers.children, {duration:0.5, y:"-=3", ease: "sine.inOut", stagger:0.05, delay: d+2.0});
			//gsap.to(self.fingers.children, {duration:1.5, alpha:0, y:"-=700", ease: "expo.in", stagger:0.05, delay: d+2.5});
			gsap.delayedCall(d + 4.4, adFinished);
		}
		var unbindSteering;
		function steerX(d) {
			gsap.to(self.nav.steer, {duration: 0.4, x: 79 + d * 10, ease: "expo"});
		}
		animateInCreative();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(1));

	// endframe
	this.fingers1 = new lib.fingers1();
	this.fingers1.name = "fingers1";
	this.fingers1.setTransform(627.05,91.85,1,1,0,0,0,50.4,44.6);

	this.handWrap = new lib.handWrap();
	this.handWrap.name = "handWrap";
	this.handWrap.setTransform(570.1,527.05,0.9,0.9,0,0,0,122,570.1);

	this.fingers = new lib.fingers();
	this.fingers.name = "fingers";
	this.fingers.setTransform(380,250);

	this.cta = new lib.empty();
	this.cta.name = "cta";
	this.cta.setTransform(-250,500);

	this.cover2 = new lib.cover2();
	this.cover2.name = "cover2";
	this.cover2.setTransform(2035,125,3.2333,0.4167,0,0,0,150,300);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.cover2},{t:this.cta},{t:this.fingers},{t:this.handWrap},{t:this.fingers1}]}).wait(1));

	// content
	this.st2 = new lib.star();
	this.st2.name = "st2";
	this.st2.setTransform(720,-77,1,1,0,0,0,23,23);

	this.st1 = new lib.star();
	this.st1.name = "st1";
	this.st1.setTransform(670,-77,1,1,0,0,0,23,23);

	this.st0 = new lib.star();
	this.st0.name = "st0";
	this.st0.setTransform(620,-77,1,1,0,0,0,23,23);

	this.vei = new lib.veilig_1();
	this.vei.name = "vei";
	this.vei.setTransform(668.05,125.1,0.5,0.4998,0,0,0,280.1,155.7);

	this.texts = new lib.empty();
	this.texts.name = "texts";

	this.bubble = new lib.unibol();
	this.bubble.name = "bubble";
	this.bubble.setTransform(-528,-437,1,1,0,0,0,472,413);

	this.bubble2 = new lib.unibol2();
	this.bubble2.name = "bubble2";
	this.bubble2.setTransform(-304,125.1,1,1,0,0,0,126,110.1);

	this.logo = new lib.logo();
	this.logo.name = "logo";
	this.logo.setTransform(-133.9,182,1,0.9988,0,0,0,0.1,0);

	this.white = new lib.empty();
	this.white.name = "white";
	this.white.setTransform(-200,0);

	this.cover = new lib.cover();
	this.cover.name = "cover";
	this.cover.setTransform(1685,125,3.2333,0.4167,0,0,0,150,300);

	this.bar = new lib.empty();
	this.bar.name = "bar";
	this.bar.setTransform(535,226);

	this.nav = new lib.navi();
	this.nav.name = "nav";
	this.nav.setTransform(670.85,205.05,0.5924,0.5926,0,0,0,79.1,27.1);

	this.arrow = new lib.cta_circle();
	this.arrow.name = "arrow";
	this.arrow.setTransform(-289.95,110.05,0.8333,0.8333,0,0,0,12,12.1);

	this.test = new cjs.Text("", "32px 'Plastic Sans'", "#FFFFFF");
	this.test.name = "test";
	this.test.lineHeight = 32;
	this.test.lineWidth = 256;
	this.test.parent = this;
	this.test.setTransform(-298,52);

	this.game = new lib.game();
	this.game.name = "game";
	this.game.setTransform(847.95,-288.05,1.1,1.1,0,0,0,250,-0.1);

	this.images = new lib.empty();
	this.images.name = "images";
	this.images.setTransform(-100,0);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.images},{t:this.game},{t:this.test},{t:this.arrow},{t:this.nav},{t:this.bar},{t:this.cover},{t:this.white},{t:this.logo},{t:this.bubble2},{t:this.bubble},{t:this.texts},{t:this.vei},{t:this.st0},{t:this.st1},{t:this.st2}]}).wait(1));

	// stageBackground
	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("rgba(0,0,0,0)").ss(1,1,1,3,true).p("EhNVgVFMCarAAAMAAAAqLMiarAAAg");
	this.shape.setTransform(485,125);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#EEEEEE").s().p("EhNVAVGMAAAgqLMCarAAAMAAAAqLg");
	this.shape_1.setTransform(485,125);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = p = new lib.AnMovieClip();
p.nominalBounds = new cjs.Rectangle(-540,-810,3060,1512);
// library properties:
lib.properties = {
	id: 'FD79252FD16D485988EA54393E3F27B9',
	width: 970,
	height: 250,
	fps: 30,
	color: "#EEEEEE",
	opacity: 1.00,
	manifest: [
		{src:"./bubble1.png", id:"bubble1"},
		{src:"./bubble2.png", id:"bubble2"},
		{src:"./hand.png", id:"hand"},
		{src:"./num.jpg", id:"num"},
		{src:"./veilig.png", id:"veilig"}
	],
	preloads: []
};



// bootstrap callback support:

(lib.Stage = function(canvas) {
	createjs.Stage.call(this, canvas);
}).prototype = p = new createjs.Stage();

p.setAutoPlay = function(autoPlay) {
	this.tickEnabled = autoPlay;
}
p.play = function() { this.tickEnabled = true; this.getChildAt(0).gotoAndPlay(this.getTimelinePosition()) }
p.stop = function(ms) { if(ms) this.seek(ms); this.tickEnabled = false; }
p.seek = function(ms) { this.tickEnabled = true; this.getChildAt(0).gotoAndStop(lib.properties.fps * ms / 1000); }
p.getDuration = function() { return this.getChildAt(0).totalFrames / lib.properties.fps * 1000; }

p.getTimelinePosition = function() { return this.getChildAt(0).currentFrame / lib.properties.fps * 1000; }

an.bootcompsLoaded = an.bootcompsLoaded || [];
if(!an.bootstrapListeners) {
	an.bootstrapListeners=[];
}

an.bootstrapCallback=function(fnCallback) {
	an.bootstrapListeners.push(fnCallback);
	if(an.bootcompsLoaded.length > 0) {
		for(var i=0; i<an.bootcompsLoaded.length; ++i) {
			fnCallback(an.bootcompsLoaded[i]);
		}
	}
};

an.compositions = an.compositions || {};
an.compositions['FD79252FD16D485988EA54393E3F27B9'] = {
	getStage: function() { return exportRoot.stage; },
	getLibrary: function() { return lib; },
	getSpriteSheet: function() { return ss; },
	getImages: function() { return img; }
};

an.compositionLoaded = function(id) {
	an.bootcompsLoaded.push(id);
	for(var j=0; j<an.bootstrapListeners.length; j++) {
		an.bootstrapListeners[j](id);
	}
}

an.getComposition = function(id) {
	return an.compositions[id];
}


an.makeResponsive = function(isResp, respDim, isScale, scaleType, domContainers) {		
	var lastW, lastH, lastS=1;		
	window.addEventListener('resize', resizeCanvas);		
	resizeCanvas();		
	function resizeCanvas() {			
		var w = lib.properties.width, h = lib.properties.height;			
		var iw = window.innerWidth, ih=window.innerHeight;			
		var pRatio = window.devicePixelRatio || 1, xRatio=iw/w, yRatio=ih/h, sRatio=1;			
		if(isResp) {                
			if((respDim=='width'&&lastW==iw) || (respDim=='height'&&lastH==ih)) {                    
				sRatio = lastS;                
			}				
			else if(!isScale) {					
				if(iw<w || ih<h)						
					sRatio = Math.min(xRatio, yRatio);				
			}				
			else if(scaleType==1) {					
				sRatio = Math.min(xRatio, yRatio);				
			}				
			else if(scaleType==2) {					
				sRatio = Math.max(xRatio, yRatio);				
			}			
		}
		domContainers[0].width = w * pRatio * sRatio;			
		domContainers[0].height = h * pRatio * sRatio;
		domContainers.forEach(function(container) {				
			container.style.width = w * sRatio + 'px';				
			container.style.height = h * sRatio + 'px';			
		});
		stage.scaleX = pRatio*sRatio;			
		stage.scaleY = pRatio*sRatio;
		lastW = iw; lastH = ih; lastS = sRatio;            
		stage.tickOnUpdate = false;            
		stage.update();            
		stage.tickOnUpdate = true;		
	}
}
an.handleSoundStreamOnTick = function(event) {
	if(!event.paused){
		var stageChild = stage.getChildAt(0);
		if(!stageChild.paused || stageChild.ignorePause){
			stageChild.syncStreamSounds();
		}
	}
}
an.handleFilterCache = function(event) {
	if(!event.paused){
		var target = event.target;
		if(target){
			if(target.filterCacheList){
				for(var index = 0; index < target.filterCacheList.length ; index++){
					var cacheInst = target.filterCacheList[index];
					if((cacheInst.startFrame <= target.currentFrame) && (target.currentFrame <= cacheInst.endFrame)){
						cacheInst.instance.cache(cacheInst.x, cacheInst.y, cacheInst.w, cacheInst.h);
					}
				}
			}
		}
	}
}


})(createjs = createjs||{}, AdobeAn = AdobeAn||{});
var createjs, AdobeAn;