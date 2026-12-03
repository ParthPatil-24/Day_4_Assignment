$(function () {
  $("#loadProducts").on("click", function () {
    $("#productStatus").text("Loading products...");
    $("#productGrid").empty();
    $.ajax({
      url: "https://fakestoreapi.com/products?limit=8",
      method: "GET",
      dataType: "json"
    }).done(function (products) {
      $("#productStatus").text(products.length + " products loaded successfully.");
      products.forEach(function (product) {
        const card = $("<article>").addClass("product-card");
        $("<img>").attr({ src: product.image, alt: product.title, loading: "lazy" }).appendTo(card);
        $("<h2>").text(product.title).appendTo(card);
        $("<p>").addClass("product-category").text(product.category).appendTo(card);
        $("<p>").addClass("price").text("$" + Number(product.price).toFixed(2)).appendTo(card);
        $("<p>").addClass("rating").text("★ " + product.rating.rate + " / 5 (" + product.rating.count + " reviews)").appendTo(card);
        $("#productGrid").append(card);
      });
    }).fail(function () {
      $("#productStatus").text("Could not load products. Please check your internet connection and try again.");
    });
  });
});