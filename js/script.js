(function (global) {

var dc = {};

var homeHtml = "snippets/home-snippet.html";
var allCategoriesUrl =
  "https://davids-restaurant.herokuapp.com/categories.json";
var categoriesTitleHtml = "snippets/categories-title-snippet.html";
var categoryHtml = "snippets/category-snippet.html";
var menuItemsUrl =
  "https://davids-restaurant.herokuapp.com/menu_items.json?category=";
var menuItemsTitleHtml = "snippets/menu-items-title.html";
var menuItemHtml = "snippets/menu-item.html";

// Convenience function for inserting innerHTML for 'select'
var insertHtml = function (selector, html) {
  var targetElem = document.querySelector(selector);
  targetElem.innerHTML = html;
};

// Show loading icon inside element identified by 'selector'.
var showLoading = function (selector) {
  var html = "<div class='text-center'>";
  html += "<img src='images/ajax-loader.gif'></div>";
  insertHtml(selector, html);
};

// Return substitute of '{{propName}}'
// with propValue in given 'string'
var insertProperty = function (string, propName, propValue) {
  var propToReplace = "{{" + propName + "}}";
  string = string.replace(new RegExp(propToReplace, "g"), propValue);
  return string;
};

// STEP 0: Thay đổi Specials tile thành random category
document.addEventListener("DOMContentLoaded", function (event) {

  // Load home snippet page
  showLoading("#main-content");
  $ajaxUtils.sendGetRequest(
    homeHtml,
    function (responseText) {
      // STEP 1: Lấy 1 category ngẫu nhiên từ API
      $ajaxUtils.sendGetRequest(
        allCategoriesUrl,
        function (categories) {
          var randomCategoryShortName =
            chooseRandomCategory(categories).short_name;
          var homeHtmlToInsertIntoMainPage =
            insertProperty(responseText, "randomCategoryShortName", "'" + randomCategoryShortName + "'");
          insertHtml("#main-content", homeHtmlToInsertIntoMainPage);
        },
        true); // JSON response
    },
    false);
});

// STEP 2: Hàm chọn random category
function chooseRandomCategory(categories) {
  var randomIndex = Math.floor(Math.random() * categories.length);
  return categories[randomIndex];
}

// Keep dc in global scope
global.$dc = dc;

})(window);
