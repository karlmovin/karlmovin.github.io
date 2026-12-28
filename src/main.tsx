import React from "react";
import ReactDOM from "react-dom/client";
import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import PackingLists from "./routes/packing_lists.tsx";
import Root from "./routes/root.tsx";
import "./i18n";
import "./index.css";
import ErrorPage from "./error-page.tsx";
import Art from "./routes/art.tsx";
import Blog from "./routes/blog.tsx";
import BookPage from "./routes/book.tsx";
import Books from "./routes/books.tsx";
import Home from "./routes/home.tsx";
import Kettlebell from "./routes/kettlebell.tsx";
import Knees from "./routes/knees.tsx";
import LinksPage from "./routes/links.tsx";
import News from "./routes/news.tsx";
import PassCalculator from "./routes/pass-calculator.tsx";
import Plyometrics from "./routes/plyometrics.tsx";
import Recipes from "./routes/recipes.tsx";
import Rpg from "./routes/rpg.tsx";
import Sandbag from "./routes/sandbag.tsx";
import Sleep from "./routes/sleep.tsx";
import Stretch from "./routes/stretch.tsx";
import Sts from "./routes/sts.tsx";
import Temperatures from "./routes/temperatures.tsx";
import Weather from "./routes/weather.tsx";
import Wines from "./routes/wines.tsx";
import Wishlist from "./routes/wishlist.tsx";
import Woodworking from "./routes/woodworking.tsx";
import Workout from "./routes/workout.tsx";

const router = createBrowserRouter([
	{
		path: "/",
		element: <Root />,
		errorElement: <ErrorPage />,
		children: [
			{
				children: [
					{ index: true, element: <Home /> },
					{
						path: "packing_lists",
						element: <PackingLists />,
					},
					{
						path: "books",
						element: <Books />,
					},
					{
						path: "books/:slug",
						element: <BookPage />,
					},
					{
						path: "links",
						element: <LinksPage />,
					},
					{
						path: "art",
						element: <Art />,
					},
					{
						path: "weather",
						element: <Weather />,
					},
					{
						path: "blog",
						element: <Blog />,
					},
					{
						path: "news",
						element: <News />,
					},
					{
						path: "woodworking",
						element: <Woodworking />,
					},
					{
						path: "sts",
						element: <Sts />,
					},
					{
						path: "rpg",
						element: <Rpg />,
					},
					{
						path: "pass-calculator",
						element: <PassCalculator />,
					},
					{
						path: "wishlist",
						element: <Wishlist />,
					},
					{
						path: "recipes",
						element: <Recipes />,
					},
					{
						path: "wines",
						element: <Wines />,
					},
					{
						path: "temperatures",
						element: <Temperatures />,
					},
					{
						path: "knees",
						element: <Knees />,
					},
					{
						path: "kettlebell",
						element: <Kettlebell />,
					},
					{
						path: "sandbag",
						element: <Sandbag />,
					},
					{
						path: "sleep",
						element: <Sleep />,
					},
					{
						path: "plyometrics",
						element: <Plyometrics />,
					},
					{
						path: "stretch",
						element: <Stretch />,
					},
					{
						path: "workout",
						element: <Workout />,
					},
				],
			},
		],
	},
]);

const root = ReactDOM.createRoot(document.getElementById("root")!);

root.render(
	<React.StrictMode>
		<RouterProvider router={router} />
	</React.StrictMode>,
);
