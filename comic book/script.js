AFRAME.registerComponent("flip", {
    schema: {
        pages: {
            type: "array", default: [
                {page: "page1"}, {page: "page2"}, {page: "page3"}, {page: "page4"}, {page: "page5"}
            ]
        }, pageindex: {
            type: "int", default: 0
        }
    }, init: function(){
        var layerentity = this.layerentity = document.querySelector("[layer]")
        var pageindex = this.data.pageindex
        window.addEventListener("keydown", (e) => {
            if (e.key === "ArrowRight" & pageindex < 4){
                pageindex += 1
                this.turnPage(pageindex)
            }
            if (e.key === "ArrowLeft" & pageindex > 0){
                pageindex -= 1
                this.turnPage(pageindex)
            }
        })
    }, turnPage: function(pageindex){
        var pages = this.data.pages
        var pageId = pages[pageindex].page
        this.layerentity.setAttribute("layer", "src", "#" + pageId)
    }
})