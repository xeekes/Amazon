using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace Amazon.DAL.Migrations
{
    /// <inheritdoc />
    public partial class AddReviewImagesSupport : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.AddColumn<string>(
                name: "Images",
                table: "Reviews",
                type: "TEXT",
                nullable: false,
                defaultValue: "");
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropColumn(
                name: "Images",
                table: "Reviews");
        }
    }
}
