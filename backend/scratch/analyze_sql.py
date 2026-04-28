import re

sql_script = r"""USE [master]
GO
/****** Object:  Database [sofast]    Script Date: 18/04/2026 15:05:21 ******/
CREATE DATABASE [sofast]
 CONTAINMENT = NONE
 ON  PRIMARY 
( NAME = N'Invoices_Data', FILENAME = N'C:\Program Files\Microsoft SQL Server\MSSQL17.MSSQLSERVER\MSSQL\DATA\Invoices_Data.MDF' , SIZE = 165760KB , MAXSIZE = UNLIMITED, FILEGROWTH = 10%)
 LOG ON 
( NAME = N'Invoices_Log', FILENAME = N'C:\Program Files\Microsoft SQL Server\MSSQL17.MSSQLSERVER\MSSQL\DATA\Invoices_log.LDF' , SIZE = 20096KB , MAXSIZE = UNLIMITED, FILEGROWTH = 10%)
 WITH CATALOG_COLLATION = DATABASE_DEFAULT, LEDGER = OFF
GO
ALTER DATABASE [sofast] SET COMPATIBILITY_LEVEL = 100
GO
IF (1 = FULLTEXTSERVICEPROPERTY('IsFullTextInstalled'))
begin
EXEC [sofast].[dbo].[sp_fulltext_database] @action = 'disable'
end
GO
ALTER DATABASE [sofast] SET ANSI_NULL_DEFAULT OFF 
GO
ALTER DATABASE [sofast] SET ANSI_NULLS OFF 
GO
ALTER DATABASE [sofast] SET ANSI_PADDING OFF 
GO
ALTER DATABASE [sofast] SET ANSI_WARNINGS OFF 
GO
ALTER DATABASE [sofast] SET ARITHABORT OFF 
GO
ALTER DATABASE [sofast] SET AUTO_CLOSE ON 
GO
ALTER DATABASE [sofast] SET AUTO_SHRINK OFF 
GO
ALTER DATABASE [sofast] SET AUTO_UPDATE_STATISTICS ON 
GO
ALTER DATABASE [sofast] SET CURSOR_CLOSE_ON_COMMIT OFF 
GO
ALTER DATABASE [sofast] SET CURSOR_DEFAULT  GLOBAL 
GO
ALTER DATABASE [sofast] SET CONCAT_NULL_YIELDS_NULL OFF 
GO
ALTER DATABASE [sofast] SET NUMERIC_ROUNDABORT OFF 
GO
ALTER DATABASE [sofast] SET QUOTED_IDENTIFIER OFF 
GO
ALTER DATABASE [sofast] SET RECURSIVE_TRIGGERS OFF 
GO
ALTER DATABASE [sofast] SET  DISABLE_BROKER 
GO
ALTER DATABASE [sofast] SET AUTO_UPDATE_STATISTICS_ASYNC OFF 
GO
ALTER DATABASE [sofast] SET DATE_CORRELATION_OPTIMIZATION OFF 
GO
ALTER DATABASE [sofast] SET TRUSTWORTHY OFF 
GO
ALTER DATABASE [sofast] SET ALLOW_SNAPSHOT_ISOLATION OFF 
GO
ALTER DATABASE [sofast] SET PARAMETERIZATION SIMPLE 
GO
ALTER DATABASE [sofast] SET READ_COMMITTED_SNAPSHOT OFF 
GO
ALTER DATABASE [sofast] SET HONOR_BROKER_PRIORITY OFF 
GO
ALTER DATABASE [sofast] SET RECOVERY SIMPLE 
GO
ALTER DATABASE [sofast] SET  MULTI_USER 
GO
ALTER DATABASE [sofast] SET PAGE_VERIFY NONE  
GO
ALTER DATABASE [sofast] SET DB_CHAINING OFF 
GO
ALTER DATABASE [sofast] SET FILESTREAM( NON_TRANSACTED_ACCESS = OFF ) 
GO
ALTER DATABASE [sofast] SET TARGET_RECOVERY_TIME = 0 SECONDS 
GO
ALTER DATABASE [sofast] SET DELAYED_DURABILITY = DISABLED 
GO
ALTER DATABASE [sofast] SET ACCELERATED_DATABASE_RECOVERY = OFF  
GO
ALTER DATABASE [sofast] SET OPTIMIZED_LOCKING = OFF 
GO
ALTER DATABASE [sofast] SET QUERY_STORE = OFF
GO
USE [sofast]
GO
/****** Object:  User [SOFAST-PC-SERVE\User]    Script Date: 18/04/2026 15:05:21 ******/
CREATE USER [SOFAST-PC-SERVE\User] WITH DEFAULT_SCHEMA=[dbo]
GO
/****** Object:  User [BUILTIN\Administrators]    Script Date: 18/04/2026 15:05:21 ******/
CREATE USER [BUILTIN\Administrators] FOR LOGIN [BUILTIN\Administrators]
GO
ALTER ROLE [db_owner] ADD MEMBER [SOFAST-PC-SERVE\User]
GO
ALTER ROLE [db_accessadmin] ADD MEMBER [SOFAST-PC-SERVE\User]
GO
ALTER ROLE [db_securityadmin] ADD MEMBER [SOFAST-PC-SERVE\User]
GO
ALTER ROLE [db_ddladmin] ADD MEMBER [SOFAST-PC-SERVE\User]
GO
ALTER ROLE [db_backupoperator] ADD MEMBER [SOFAST-PC-SERVE\User]
GO
ALTER ROLE [db_datareader] ADD MEMBER [SOFAST-PC-SERVE\User]
GO
ALTER ROLE [db_datawriter] ADD MEMBER [SOFAST-PC-SERVE\User]
GO
ALTER ROLE [db_denydatareader] ADD MEMBER [SOFAST-PC-SERVE\User]
GO
ALTER ROLE [db_denydatawriter] ADD MEMBER [SOFAST-PC-SERVE\User]
GO
ALTER ROLE [db_owner] ADD MEMBER [BUILTIN\Administrators]
GO
/****** Object:  Schema [BUILTIN\Administrators]    Script Date: 18/04/2026 15:05:21 ******/
CREATE SCHEMA [BUILTIN\Administrators]
GO
/****** Object:  Table [dbo].[customer]    Script Date: 18/04/2026 15:05:21 ******/
SET ANSI_NULLS ON
GO
SET QUOTED_IDENTIFIER ON
GO
CREATE TABLE [dbo].[customer](
	[code] [nvarchar](20) NOT NULL,
	[name] [nvarchar](50) NULL,
	[address] [nvarchar](100) NULL,
	[telephone] [nvarchar](10) NULL,
	[telephone1] [nvarchar](10) NULL,
	[brand] [nvarchar](15) NULL,
	[model] [nvarchar](25) NULL,
	[vehicleno] [nvarchar](15) NULL,
	[engineno] [nvarchar](25) NULL,
	[chessisno] [nvarchar](25) NULL,
	[datepurchased] [smalldatetime] NULL,
	[discount] [float] NULL,
	[lastentry] [smalldatetime] NULL,
	[dueamount] [money] NULL,
	[creditlimit] [money] NULL,
	[cusgtn] [int] NULL,
	[BadDetor] [nvarchar](255) NULL,
	[Route] [nvarchar](10) NULL,
	[ID] [numeric](18, 0) IDENTITY(1,1) NOT NULL,
	[CreditPeriod] [int] NULL,
	[Category] [nchar](10) NULL,
	[Color] [nchar](25) NULL,
	[YearMake] [int] NULL,
	[1Meter] [numeric](18, 0) NULL,
	[1Service] [smalldatetime] NULL,
	[AccNo] [char](20) NULL,
	[Target] [float] NULL,
	[Use2Price] [int] NULL,
	[Completed] [int] NULL,
	[VATNo] [nchar](25) NOT NULL,
	[NotVisible] [int] NOT NULL,
	[LoyaltyId] [char](25) NOT NULL,
	[Rep] [char](10) NOT NULL,
	[DOB] [smalldatetime] NOT NULL,
 CONSTRAINT [PK_customer] PRIMARY KEY NONCLUSTERED 
(
	[code] ASC
)WITH (PAD_INDEX = OFF, STATISTICS_NORECOMPUTE = OFF, IGNORE_DUP_KEY = OFF, ALLOW_ROW_LOCKS = ON, ALLOW_PAGE_LOCKS = ON, OPTIMIZE_FOR_SEQUENTIAL_KEY = OFF) ON [PRIMARY]
) ON [PRIMARY]
GO
SET ANSI_PADDING ON
GO
/****** Object:  Index [IX_customer]    Script Date: 18/04/2026 15:05:22 ******/
CREATE CLUSTERED INDEX [IX_customer] ON [dbo].[customer]
(
	[code] ASC
)WITH (PAD_INDEX = OFF, STATISTICS_NORECOMPUTE = OFF, SORT_IN_TEMPDB = OFF, DROP_EXISTING = OFF, ONLINE = OFF, ALLOW_ROW_LOCKS = ON, ALLOW_PAGE_LOCKS = ON, OPTIMIZE_FOR_SEQUENTIAL_KEY = OFF) ON [PRIMARY]
GO
/****** Object:  Table [dbo].[PACKAGESTICKER]    Script Date: 18/04/2026 15:05:22 ******/
SET ANSI_NULLS ON
GO
SET QUOTED_IDENTIFIER ON
GO
CREATE TABLE [dbo].[PACKAGESTICKER](
	[code] [nvarchar](20) NOT NULL
) ON [PRIMARY]
GO
/****** Object:  View [dbo].[vwPackageSticker]    Script Date: 18/04/2026 15:05:22 ******/
SET ANSI_NULLS ON
GO
SET QUOTED_IDENTIFIER ON
GO
CREATE VIEW [dbo].[vwPackageSticker]
AS
SELECT     dbo.customer.code, dbo.customer.name, dbo.customer.address, dbo.customer.telephone, dbo.customer.telephone1
FROM         dbo.PACKAGESTICKER LEFT OUTER JOIN
                      dbo.customer ON dbo.PACKAGESTICKER.code = dbo.customer.code
GO
/****** Object:  Table [dbo].[invtra]    Script Date: 18/04/2026 15:05:22 ******/
SET ANSI_NULLS ON
GO
SET QUOTED_IDENTIFIER ON
GO
CREATE TABLE [dbo].[invtra](
	[no] [numeric](10, 0) NULL,
	[code] [nvarchar](25) NULL,
	[description] [nvarchar](100) NULL,
	[SellingRate] [float] NULL,
	[discount] [float] NULL,
	[discount1] [float] NULL,
	[discount2] [float] NULL,
	[discount2Type] [int] NULL,
	[qty] [float] NULL,
	[value] [float] NULL,
	[type] [smallint] NULL,
	[grnRate] [float] NULL,
	[return] [float] NULL,
	[id] [numeric](10, 0) IDENTITY(1,1) NOT NULL,
	[lock] [float] NULL,
	[couponNo] [char](25) NULL,
	[trdate] [smalldatetime] NULL,
	[Rate] [float] NULL,
	[cusWaranty] [float] NULL,
	[Worker] [char](10) NOT NULL,
	[Worker1] [char](10) NULL,
	[Worker2] [char](10) NULL,
	[WorkerAmt] [numeric](18, 0) NULL,
	[WorkerAmt1] [numeric](18, 0) NULL,
	[WorkerAmt2] [numeric](18, 0) NULL,
	[EntryType] [int] NOT NULL,
	[GroupCode] [nchar](10) NOT NULL,
	[BOXNO] [nvarchar](25) NULL,
	[RONO] [nvarchar](25) NULL,
	[MACHINENO] [nvarchar](25) NULL,
	[TANKNO] [nvarchar](25) NULL,
	[Completed] [int] NOT NULL,
	[Incentive] [numeric](18, 0) NOT NULL,
	[FreeIssue] [numeric](18, 0) NOT NULL,
	[RecDate] [smalldatetime] NOT NULL
) ON [PRIMARY]
GO
/****** Object:  Index [IX_invtra]    Script Date: 18/04/2026 15:05:22 ******/
CREATE CLUSTERED INDEX [IX_invtra] ON [dbo].[invtra]
(
	[no] ASC
)WITH (PAD_INDEX = OFF, STATISTICS_NORECOMPUTE = OFF, SORT_IN_TEMPDB = OFF, DROP_EXISTING = OFF, ONLINE = OFF, ALLOW_ROW_LOCKS = ON, ALLOW_PAGE_LOCKS = ON, OPTIMIZE_FOR_SEQUENTIAL_KEY = OFF) ON [PRIMARY]
GO
/****** Object:  View [dbo].[vwInvSummaryTra]    Script Date: 18/04/2026 15:05:22 ******/
SET ANSI_NULLS ON
GO
SET QUOTED_IDENTIFIER ON
GO
CREATE VIEW [dbo].[vwInvSummaryTra]
AS
SELECT     no, trdate
FROM         dbo.invtra
GROUP BY no, trdate
GO
/****** Object:  Table [dbo].[gren]    Script Date: 18/04/2026 15:05:22 ******/
SET ANSI_NULLS ON
GO
SET QUOTED_IDENTIFIER ON
GO
CREATE TABLE [dbo].[gren](
	[no] [numeric](10, 0) IDENTITY(1,1) NOT NULL,
	[date] [smalldatetime] NULL,
	[grnno] [int] NULL,
	[time] [nvarchar](20) NULL
) ON [PRIMARY]
GO
/****** Object:  Index [IX_gren]    Script Date: 18/04/2026 15:05:22 ******/
CREATE CLUSTERED INDEX [IX_gren] ON [dbo].[gren]
(
	[no] ASC
)WITH (PAD_INDEX = OFF, STATISTICS_NORECOMPUTE = OFF, SORT_IN_TEMPDB = OFF, DROP_EXISTING = OFF, ONLINE = OFF, ALLOW_ROW_LOCKS = ON, ALLOW_PAGE_LOCKS = ON, OPTIMIZE_FOR_SEQUENTIAL_KEY = OFF) ON [PRIMARY]
GO
/****** Object:  Table [dbo].[gtnSerial]    Script Date: 18/04/2026 15:05:22 ******/
SET ANSI_NULLS ON
GO
SET QUOTED_IDENTIFIER ON
GO
CREATE TABLE [dbo].[gtnSerial](
	[no] [numeric](10, 0) IDENTITY(1,1) NOT NULL,
	[date] [smalldatetime] NOT NULL,
	[SystemRef] [nchar](25) NOT NULL,
 CONSTRAINT [PK_gtnSerial] PRIMARY KEY CLUSTERED 
(
	[no] ASC
)WITH (PAD_INDEX = OFF, STATISTICS_NORECOMPUTE = OFF, IGNORE_DUP_KEY = OFF, ALLOW_ROW_LOCKS = ON, ALLOW_PAGE_LOCKS = ON, OPTIMIZE_FOR_SEQUENTIAL_KEY = OFF) ON [PRIMARY]
) ON [PRIMARY]
GO
/****** Object:  Table [dbo].[invoice]    Script Date: 18/04/2026 15:05:22 ******/
SET ANSI_NULLS ON
GO
SET QUOTED_IDENTIFIER ON
GO
CREATE TABLE [dbo].[invoice](
	[no] [numeric](10, 0) IDENTITY(1,1) NOT NULL,
	[cuscode] [nvarchar](20) NULL,
	[date] [smalldatetime] NULL,
	[meter] [float] NULL,
	[jobdone] [nvarchar](10) NULL,
	[jobdone1] [nvarchar](10) NULL,
	[value] [float] NULL,
	[DiscountTotalBill] [float] NULL,
	[cusname] [nvarchar](50) NULL,
	[regcus] [int] NULL,
	[paid] [float] NULL,
	[systemref] [nvarchar](30) NULL,
	[jobsheet] [numeric](18, 0) NULL,
	[lock] [float] NULL,
	[paidby] [int] NULL,
	[user] [char](10) NULL,
	[Remark] [nvarchar](200) NULL,
	[SetDiscount] [float] NULL,
	[InvType] [int] NULL,
	[Computer] [nchar](50) NULL,
	[CashRec] [float] NULL,
	[PrintCopy] [int] NOT NULL,
	[MasterPO] [char](20) NULL,
	[CusPO] [char](20) NULL,
	[InvMode] [int] NOT NULL,
	[Completed] [int] NOT NULL
) ON [PRIMARY]
GO
/****** Object:  Index [IX_invoice]    Script Date: 18/04/2026 15:05:22 ******/
CREATE CLUSTERED INDEX [IX_invoice] ON [dbo].[invoice]
(
	[no] ASC
)WITH (PAD_INDEX = OFF, STATISTICS_NORECOMPUTE = OFF, SORT_IN_TEMPDB = OFF, DROP_EXISTING = OFF, ONLINE = OFF, ALLOW_ROW_LOCKS = ON, ALLOW_PAGE_LOCKS = ON, OPTIMIZE_FOR_SEQUENTIAL_KEY = OFF) ON [PRIMARY]
GO
/****** Object:  Table [dbo].[StockSerialNo]    Script Date: 18/04/2026 15:05:22 ******/
SET ANSI_NULLS ON
GO
SET QUOTED_IDENTIFIER ON
GO
CREATE TABLE [dbo].[StockSerialNo](
	[Grn] [numeric](18, 0) NULL,
	[Code] [nvarchar](25) NOT NULL,
	[SerialNo] [nvarchar](25) NOT NULL,
	[DPMCOInvDate] [smalldatetime] NOT NULL,
	[InvNo] [numeric](18, 0) NOT NULL,
	[GTNNo] [numeric](18, 0) NOT NULL,
	[GRENo] [numeric](18, 0) NOT NULL,
	[CRTNNo] [numeric](18, 0) NOT NULL,
	[Status] [int] NOT NULL,
	[PrimarySN] [nvarchar](25) NOT NULL,
	[CusTelephone] [nchar](32) NOT NULL,
	[VehicleModle] [nchar](30) NOT NULL,
	[VehicleNo] [nchar](15) NOT NULL,
	[CusInvDate] [smalldatetime] NOT NULL,
	[Mileage] [nchar](15) NOT NULL,
	[WarrantyExpDate] [smalldatetime] NOT NULL,
	[Id] [numeric](18, 0) IDENTITY(1,1) NOT NULL,
	[UploadedWarrantyCard] [int] NOT NULL,
	[UploadedWarranty] [int] NOT NULL,
	[WarrantyClaimDate] [smalldatetime] NOT NULL,
	[WarrantyClaimMode] [int] NOT NULL,
	[UploadSerial] [int] NOT NULL,
	[UploadSales] [int] NOT NULL,
 CONSTRAINT [PK_StockSerialNo] PRIMARY KEY CLUSTERED 
(
	[Code] ASC,
	[SerialNo] ASC
)WITH (PAD_INDEX = OFF, STATISTICS_NORECOMPUTE = OFF, IGNORE_DUP_KEY = OFF, ALLOW_ROW_LOCKS = ON, ALLOW_PAGE_LOCKS = ON, OPTIMIZE_FOR_SEQUENTIAL_KEY = OFF) ON [PRIMARY]
) ON [PRIMARY]
GO
/****** Object:  Table [dbo].[InvReturn]    Script Date: 18/04/2026 15:05:22 ******/
SET ANSI_NULLS ON
GO
SET QUOTED_IDENTIFIER ON
GO
CREATE TABLE [dbo].[InvReturn](
	[No] [numeric](18, 0) IDENTITY(1,1) NOT NULL,
	[Date] [smalldatetime] NOT NULL,
	[Customer] [nvarchar](20) NOT NULL,
	[Code] [nvarchar](25) NOT NULL,
	[Type] [int] NULL,
	[CodeDamage] [nvarchar](25) NULL,
	[Qty] [float] NOT NULL,
	[Rate] [float] NOT NULL,
	[Cost] [float] NULL,
	[Remark] [nvarchar](100) NOT NULL,
	[Time] [char](15) NULL,
	[Active] [int] NULL,
	[GroupId] [numeric](18, 0) NULL,
	[InvTraId] [numeric](18, 0) NULL,
	[SupCode] [nchar](5) NULL,
	[SupRtnNo] [numeric](18, 0) NULL,
	[SerialNo] [nchar](25) NOT NULL
) ON [PRIMARY]
GO
/****** Object:  View [dbo].[vwSerialDetails]    Script Date: 18/04/2026 15:05:22 ******/
SET ANSI_NULLS ON
GO
SET QUOTED_IDENTIFIER ON
GO
CREATE VIEW [dbo].[vwSerialDetails]
AS
SELECT     dbo.StockSerialNo.Grn AS GRN, dbo.StockSerialNo.DPMCOInvDate AS GRnDate, dbo.StockSerialNo.Code AS ItmCode, dbo.StockSerialNo.SerialNo, 
                      dbo.invoice.no AS InvNo, dbo.invoice.date AS InvDate, dbo.invoice.cuscode AS InvCusCode, dbo.invoice.cusname AS InvCusName, dbo.StockSerialNo.GTNNo, 
                      dbo.gtnSerial.date AS GTNDate, dbo.gren.no AS GRENNo, dbo.gren.date AS GRENDate, dbo.gren.grnno AS GRENGrnNo, dbo.InvReturn.No, dbo.InvReturn.Date
FROM         dbo.StockSerialNo LEFT OUTER JOIN
                      dbo.InvReturn ON dbo.StockSerialNo.CRTNNo = dbo.InvReturn.No LEFT OUTER JOIN
                      dbo.gren ON dbo.StockSerialNo.GRENo = dbo.gren.no LEFT OUTER JOIN
                      dbo.gtnSerial ON dbo.StockSerialNo.GTNNo = dbo.gtnSerial.no LEFT OUTER JOIN
                      dbo.invoice ON dbo.StockSerialNo.InvNo = dbo.invoice.no
GO
/****** Object:  Table [dbo].[STOCKMASTER]    Script Date: 18/04/2026 15:05:22 ******/
SET ANSI_NULLS ON
GO
SET QUOTED_IDENTIFIER ON
GO
CREATE TABLE [dbo].[STOCKMASTER](
	[ID] [numeric](18, 0) IDENTITY(1,1) NOT NULL,
	[description] [nvarchar](100) NULL,
	[catagory] [nvarchar](10) NULL,
	[location] [nvarchar](10) NULL,
	[reorder] [float] NULL,
	[quantity] [float] NULL,
	[value] [float] NULL,
	[code] [nvarchar](25) NOT NULL,
	[selling] [float] NULL,
	[selling1] [float] NULL,
	[selling2] [float] NULL,
	[type] [float] NULL,
	[bikename] [nvarchar](50) NULL,
	[bikename1] [nvarchar](50) NULL,
	[bikename2] [nvarchar](50) NULL,
	[bikename3] [nvarchar](50) NULL,
	[loc1qty] [float] NULL,
	[loc2qty] [float] NULL,
	[loc3qty] [float] NULL,
	[loc1val] [float] NULL,
	[loc2val] [float] NULL,
	[loc3val] [float] NULL,
	[loc1loc] [nvarchar](10) NULL,
	[loc2loc] [nvarchar](10) NULL,
	[loc3loc] [nvarchar](10) NULL,
	[oldprice] [float] NULL,
	[supcode] [char](5) NULL,
	[barcode] [nvarchar](50) NULL,
	[gencode] [nvarchar](25) NULL,
	[suppcode] [nvarchar](25) NULL,
	[CatId] [int] NULL,
	[CatRef] [int] NULL,
	[ProductGroup] [numeric](18, 0) NULL,
	[discount] [float] NULL,
	[ReqQty1] [float] NULL,
	[ReqQty2] [float] NULL,
	[AltLoc] [nvarchar](50) NULL,
	[RoundOff] [float] NULL,
	[ItmCostChange] [int] NULL,
	[ItmType] [int] NULL,
	[lstStkTake] [smalldatetime] NULL,
	[MaxQty] [float] NULL,
	[PackSize] [nvarchar](10) NULL,
	[NameSinhala] [nvarchar](100) NULL,
	[MasterPack] [float] NULL,
	[Note] [nvarchar](4000) NULL,
	[Remark] [nchar](250) NULL,
	[Brand] [nvarchar](20) NULL,
	[Generic] [nvarchar](25) NULL,
	[RoundDirection] [int] NULL,
	[DiscountRs] [float] NULL,
	[Color] [numeric](18, 0) NULL,
	[ColorRemark] [nvarchar](100) NULL,
	[LstGrnPrice] [float] NULL,
	[LstGrnNo] [numeric](18, 0) NULL,
	[LstGrnDate] [smalldatetime] NULL,
	[LstGrnQty] [float] NULL,
	[LstInvNo] [numeric](18, 0) NULL,
	[LstInvDate] [smalldatetime] NULL,
	[LstInvQty] [float] NULL,
	[CusWarranty] [int] NOT NULL,
	[SupWarranty] [int] NOT NULL,
	[Stk0PO] [int] NULL,
	[Subcatagory] [nchar](10) NULL,
	[RoundOffApply] [int] NOT NULL,
	[BulkItem] [int] NULL,
	[MPCost] [float] NULL,
	[Status] [char](1) NOT NULL,
	[Status1] [char](1) NULL,
	[PriceUpdateDate] [smalldatetime] NOT NULL,
	[ReOrderQty] [float] NULL,
	[RLEDate] [smalldatetime] NULL,
	[LinkCompany] [char](10) NULL,
	[ChangeProductGroup] [int] NULL,
	[CanInvBelowCost] [int] NULL,
	[ProductLine] [nchar](15) NOT NULL,
	[DecimalNotAllow] [int] NULL,
	[Incentive] [decimal](18, 0) NULL,
	[FreeIssueQty] [decimal](18, 0) NULL,
 CONSTRAINT [PK_STOCKMASTER] PRIMARY KEY CLUSTERED 
(
	[code] ASC
)WITH (PAD_INDEX = OFF, STATISTICS_NORECOMPUTE = OFF, IGNORE_DUP_KEY = OFF, ALLOW_ROW_LOCKS = ON, ALLOW_PAGE_LOCKS = ON, OPTIMIZE_FOR_SEQUENTIAL_KEY = OFF) ON [PRIMARY]
) ON [PRIMARY]
GO
/****** Object:  Table [dbo].[BOQ]    Script Date: 18/04/2026 15:05:22 ******/
SET ANSI_NULLS ON
GO
SET QUOTED_IDENTIFIER ON
GO
CREATE TABLE [dbo].[BOQ](
	[MainProduct] [nchar](25) NOT NULL,
	[MaterialProduct] [nchar](25) NOT NULL,
	[Qty] [float] NOT NULL,
	[Type] [int] NOT NULL
) ON [PRIMARY]
GO
/****** Object:  View [dbo].[vwBOQ]    Script Date: 18/04/2026 15:05:22 ******/
SET ANSI_NULLS ON
GO
SET QUOTED_IDENTIFIER ON
GO
CREATE VIEW [dbo].[vwBOQ]
AS
SELECT     dbo.BOQ.MainProduct, STOCKMASTER_1.description AS MainProductDesc, dbo.BOQ.MaterialProduct, dbo.STOCKMASTER.description AS MaterialProductDesc, 
                      dbo.BOQ.Qty, 0 AS Used, dbo.STOCKMASTER.type
FROM         dbo.BOQ LEFT OUTER JOIN
                      dbo.STOCKMASTER ON dbo.BOQ.MaterialProduct = dbo.STOCKMASTER.code LEFT OUTER JOIN
                      dbo.STOCKMASTER AS STOCKMASTER_1 ON dbo.BOQ.MainProduct = STOCKMASTER_1.code
GO
/****** Object:  Table [dbo].[ServiceLimit]    Script Date: 18/04/2026 15:05:22 ******/
SET ANSI_NULLS ON
GO
SET QUOTED_IDENTIFIER ON
GO
CREATE TABLE [dbo].[ServiceLimit](
	[Limit] [float] NULL,
	[Code] [nvarchar](25) NULL,
	[type] [int] NULL
) ON [PRIMARY]
GO
/****** Object:  View [dbo].[VwServiceLimit]    Script Date: 18/04/2026 15:05:22 ******/
SET ANSI_NULLS ON
GO
SET QUOTED_IDENTIFIER ON
GO
CREATE VIEW [dbo].[VwServiceLimit]
AS
SELECT     dbo.ServiceLimit.Limit, dbo.ServiceLimit.Code, dbo.STOCKMASTER.description, dbo.ServiceLimit.type
FROM         dbo.ServiceLimit LEFT OUTER JOIN
                      dbo.STOCKMASTER ON dbo.ServiceLimit.Code = dbo.STOCKMASTER.code
GO
/****** Object:  Table [dbo].[Adj_Head]    Script Date: 18/04/2026 15:05:22 ******/
SET ANSI_NULLS ON
GO
SET QUOTED_IDENTIFIER ON
GO
CREATE TABLE [dbo].[Adj_Head](
	[no] [numeric](10, 0) IDENTITY(1,1) NOT NULL,
	[date] [smalldatetime] NULL,
	[user] [char](10) NULL,
	[time] [nvarchar](50) NULL,
	[adjtype] [char](10) NULL
) ON [PRIMARY]
GO
/****** Object:  Index [IX_Adj_Head]    Script Date: 18/04/2026 15:05:22 ******/
CREATE CLUSTERED INDEX [IX_Adj_Head] ON [dbo].[Adj_Head]
(
	[no] ASC
)WITH (PAD_INDEX = OFF, STATISTICS_NORECOMPUTE = OFF, SORT_IN_TEMPDB = OFF, DROP_EXISTING = OFF, ONLINE = OFF, ALLOW_ROW_LOCKS = ON, ALLOW_PAGE_LOCKS = ON, OPTIMIZE_FOR_SEQUENTIAL_KEY = OFF) ON [PRIMARY]
GO
/****** Object:  Table [dbo].[Adj_Trans]    Script Date: 18/04/2026 15:05:22 ******/
SET ANSI_NULLS ON
GO
SET QUOTED_IDENTIFIER ON
GO
CREATE TABLE [dbo].[Adj_Trans](
	[no] [numeric](10, 0) NULL,
	[code] [nvarchar](25) NULL,
	[qty] [float] NULL,
	[Rate] [float] NULL,
	[id] [numeric](18, 0) IDENTITY(1,1) NOT NULL
) ON [PRIMARY]
GO
/****** Object:  Index [IX_Adj_Trans]    Script Date: 18/04/2026 15:05:22 ******/
CREATE CLUSTERED INDEX [IX_Adj_Trans] ON [dbo].[Adj_Trans]
(
	[no] ASC
)WITH (PAD_INDEX = OFF, STATISTICS_NORECOMPUTE = OFF, SORT_IN_TEMPDB = OFF, DROP_EXISTING = OFF, ONLINE = OFF, ALLOW_ROW_LOCKS = ON, ALLOW_PAGE_LOCKS = ON, OPTIMIZE_FOR_SEQUENTIAL_KEY = OFF) ON [PRIMARY]
GO
/****** Object:  Table [dbo].[AdjTypes]    Script Date: 18/04/2026 15:05:22 ******/
SET ANSI_NULLS ON
GO
SET QUOTED_IDENTIFIER ON
GO
CREATE TABLE [dbo].[AdjTypes](
	[code] [nvarchar](10) NOT NULL,
	[description] [nvarchar](50) NULL,
	[ID] [numeric](18, 0) IDENTITY(1,1) NOT NULL
) ON [PRIMARY]
GO
SET ANSI_PADDING ON
GO
/****** Object:  Index [IX_AdjTypes]    Script Date: 18/04/2026 15:05:22 ******/
CREATE CLUSTERED INDEX [IX_AdjTypes] ON [dbo].[AdjTypes]
(
	[code] ASC
)WITH (PAD_INDEX = OFF, STATISTICS_NORECOMPUTE = OFF, SORT_IN_TEMPDB = OFF, DROP_EXISTING = OFF, ONLINE = OFF, ALLOW_ROW_LOCKS = ON, ALLOW_PAGE_LOCKS = ON, OPTIMIZE_FOR_SEQUENTIAL_KEY = OFF) ON [PRIMARY]
GO
/****** Object:  View [dbo].[AdjQuery]    Script Date: 18/04/2026 15:05:22 ******/
SET ANSI_NULLS ON
GO
SET QUOTED_IDENTIFIER ON
GO
CREATE VIEW [dbo].[AdjQuery]
AS
SELECT     TOP 100 PERCENT dbo.Adj_Head.no, dbo.Adj_Head.date, dbo.Adj_Trans.code, dbo.STOCKMASTER.description, dbo.Adj_Trans.qty, dbo.Adj_Trans.Rate, 
                      'ADJ' + LTRIM(STR(dbo.Adj_Head.no)) AS reference, dbo.AdjTypes.description AS adjname, dbo.Adj_Head.adjtype
FROM         dbo.AdjTypes RIGHT OUTER JOIN
                      dbo.Adj_Head ON dbo.AdjTypes.code = dbo.Adj_Head.adjtype LEFT OUTER JOIN
                      dbo.STOCKMASTER RIGHT OUTER JOIN
                      dbo.Adj_Trans ON dbo.STOCKMASTER.code = dbo.Adj_Trans.code ON dbo.Adj_Head.no = dbo.Adj_Trans.no
ORDER BY dbo.Adj_Head.no
GO
/****** Object:  Table [dbo].[TmpInvTra]    Script Date: 18/04/2026 15:05:22 ******/
SET ANSI_NULLS ON
GO
SET QUOTED_IDENTIFIER ON
GO
CREATE TABLE [dbo].[TmpInvTra](
	[no] [numeric](10, 0) NULL,
	[code] [nvarchar](25) NULL,
	[description] [nvarchar](100) NULL,
	[SellingRate] [float] NULL,
	[discount] [float] NULL,
	[discount1] [float] NULL,
	[discount2Type] [float] NULL,
	[qty] [float] NULL,
	[value] [float] NULL,
	[type] [smallint] NULL,
	[grnRate] [float] NULL,
	[return] [float] NULL,
	[id] [numeric](10, 0) IDENTITY(1,1) NOT NULL,
	[lock] [float] NULL,
	[couponNo] [char](25) NULL,
	[trdate] [smalldatetime] NULL,
	[Rate] [float] NULL
) ON [PRIMARY]
GO
/****** Object:  Table [dbo].[workers]    Script Date: 18/04/2026 15:05:22 ******/
SET ANSI_NULLS ON
GO
SET QUOTED_IDENTIFIER ON
GO
CREATE TABLE [dbo].[workers](
	[code] [nvarchar](10) NULL,
	[description] [nvarchar](50) NULL,
	[Default] [int] NULL,
	[ID] [numeric](18, 0) IDENTITY(1,1) NOT NULL
) ON [PRIMARY]
GO
SET ANSI_PADDING ON
GO
/****** Object:  Index [IX_workers]    Script Date: 18/04/2026 15:05:22 ******/
CREATE CLUSTERED INDEX [IX_workers] ON [dbo].[workers]
(
	[code] ASC
)WITH (PAD_INDEX = OFF, STATISTICS_NORECOMPUTE = OFF, SORT_IN_TEMPDB = OFF, DROP_EXISTING = OFF, ONLINE = OFF, ALLOW_ROW_LOCKS = ON, ALLOW_PAGE_LOCKS = ON, OPTIMIZE_FOR_SEQUENTIAL_KEY = OFF) ON [PRIMARY]
GO
/****** Object:  Table [dbo].[suplier]    Script Date: 18/04/2026 15:05:22 ******/
SET ANSI_NULLS ON
GO
SET QUOTED_IDENTIFIER ON
GO
CREATE TABLE [dbo].[suplier](
	[code] [nvarchar](5) NULL,
	[name] [nvarchar](50) NULL,
	[address] [nvarchar](100) NULL,
	[telephone] [nvarchar](10) NULL,
	[telephone1] [nvarchar](10) NULL,
	[ID] [numeric](18, 0) IDENTITY(1,1) NOT NULL
) ON [PRIMARY]
GO
SET ANSI_PADDING ON
GO
/****** Object:  Index [IX_suplier]    Script Date: 18/04/2026 15:05:22 ******/
CREATE CLUSTERED INDEX [IX_suplier] ON [dbo].[suplier]
(
	[code] ASC
)WITH (PAD_INDEX = OFF, STATISTICS_NORECOMPUTE = OFF, SORT_IN_TEMPDB = OFF, DROP_EXISTING = OFF, ONLINE = OFF, ALLOW_ROW_LOCKS = ON, ALLOW_PAGE_LOCKS = ON, OPTIMIZE_FOR_SEQUENTIAL_KEY = OFF) ON [PRIMARY]
GO
/****** Object:  Table [dbo].[TmpInvoice]    Script Date: 18/04/2026 15:05:22 ******/
SET ANSI_NULLS ON
GO
SET QUOTED_IDENTIFIER ON
GO
CREATE TABLE [dbo].[TmpInvoice](
	[no] [numeric](10, 0) IDENTITY(1,1) NOT NULL,
	[cuscode] [nvarchar](20) NULL,
	[date] [smalldatetime] NULL,
	[meter] [float] NULL,
	[jobdone] [nvarchar](10) NULL,
	[value] [float] NULL,
	[cusname] [nvarchar](50) NULL,
	[regcus] [smallint] NULL,
	[paid] [float] NULL,
	[systemref] [nvarchar](30) NULL,
	[jobsheet] [numeric](18, 0) NULL,
	[lock] [float] NULL,
	[paidby] [int] NULL,
	[user] [char](10) NULL,
	[Remark] [nvarchar](100) NULL,
	[SetDiscount] [float] NULL,
	[InvType] [int] NULL,
	[Computer] [nchar](50) NULL,
	[CashRec] [float] NULL
) ON [PRIMARY]
GO
/****** Object:  Table [dbo].[Brand]    Script Date: 18/04/2026 15:05:22 ******/
SET ANSI_NULLS ON
GO
SET QUOTED_IDENTIFIER ON
GO
CREATE TABLE [dbo].[Brand](
	[code] [nvarchar](10) NOT NULL,
	[description] [nvarchar](50) NULL,
	[ID] [numeric](18, 0) IDENTITY(1,1) NOT NULL,
 CONSTRAINT [PK_Brand] PRIMARY KEY CLUSTERED 
(
	[code] ASC
)WITH (PAD_INDEX = OFF, STATISTICS_NORECOMPUTE = OFF, IGNORE_DUP_KEY = OFF, ALLOW_ROW_LOCKS = ON, ALLOW_PAGE_LOCKS = ON, OPTIMIZE_FOR_SEQUENTIAL_KEY = OFF) ON [PRIMARY]
) ON [PRIMARY]
GO
/****** Object:  Table [dbo].[catagory]    Script Date: 18/04/2026 15:05:22 ******/
SET ANSI_NULLS ON
GO
SET QUOTED_IDENTIFIER ON
GO
CREATE TABLE [dbo].[catagory](
	[code] [nvarchar](10) NULL,
	[description] [nvarchar](50) NULL,
	[discount] [int] NULL,
	[ID] [numeric](18, 0) IDENTITY(1,1) NOT NULL
) ON [PRIMARY]
GO
SET ANSI_PADDING ON
GO
/****** Object:  Index [IX_catagory]    Script Date: 18/04/2026 15:05:22 ******/
CREATE CLUSTERED INDEX [IX_catagory] ON [dbo].[catagory]
(
	[code] ASC
)WITH (PAD_INDEX = OFF, STATISTICS_NORECOMPUTE = OFF, SORT_IN_TEMPDB = OFF, DROP_EXISTING = OFF, ONLINE = OFF, ALLOW_ROW_LOCKS = ON, ALLOW_PAGE_LOCKS = ON, OPTIMIZE_FOR_SEQUENTIAL_KEY = OFF) ON [PRIMARY]
GO
/****** Object:  Table [dbo].[Model]    Script Date: 18/04/2026 15:05:22 ******/
SET ANSI_NULLS ON
GO
SET QUOTED_IDENTIFIER ON
GO
CREATE TABLE [dbo].[Model](
	[code] [nvarchar](50) NOT NULL,
	[description] [nvarchar](50) NULL,
	[ID] [numeric](18, 0) IDENTITY(1,1) NOT NULL,
 CONSTRAINT [PK_Model] PRIMARY KEY CLUSTERED 
(
	[code] ASC
)WITH (PAD_INDEX = OFF, STATISTICS_NORECOMPUTE = OFF, IGNORE_DUP_KEY = OFF, ALLOW_ROW_LOCKS = ON, ALLOW_PAGE_LOCKS = ON, OPTIMIZE_FOR_SEQUENTIAL_KEY = OFF) ON [PRIMARY]
) ON [PRIMARY]
GO
/****** Object:  Table [dbo].[CusCategory]    Script Date: 18/04/2026 15:05:22 ******/
SET ANSI_NULLS ON
GO
SET QUOTED_IDENTIFIER ON
GO
CREATE TABLE [dbo].[CusCategory](
	[Code] [nchar](10) NULL,
	[Description] [nchar](50) NULL
) ON [PRIMARY]
GO
/****** Object:  View [dbo].[TmpInvoiceQuery]    Script Date: 18/04/2026 15:05:22 ******/
SET ANSI_NULLS ON
GO
SET QUOTED_IDENTIFIER ON
GO
CREATE VIEW [dbo].[TmpInvoiceQuery]
AS
SELECT     TOP 100 PERCENT dbo.TmpInvoice.no AS invoice_no, dbo.TmpInvoice.cuscode, dbo.TmpInvoice.date, dbo.TmpInvoice.meter, dbo.TmpInvoice.jobdone, 
                      dbo.TmpInvoice.value AS invoice_value, dbo.TmpInvoice.cusname, dbo.TmpInvoice.regcus, dbo.TmpInvoice.paid, dbo.TmpInvoice.systemref, 
                      dbo.TmpInvTra.no AS invtra_no, dbo.TmpInvTra.code AS invtra_code, dbo.TmpInvTra.description, dbo.TmpInvTra.SellingRate, 
                      dbo.TmpInvTra.discount AS invtra_discount, dbo.TmpInvTra.qty, dbo.TmpInvTra.value AS invtra_value, dbo.TmpInvTra.type, dbo.customer.code, dbo.customer.name, 
                      dbo.customer.address, dbo.customer.telephone, dbo.customer.telephone1, dbo.Brand.description AS Brand, dbo.Model.description AS Model, dbo.customer.vehicleno, 
                      dbo.customer.engineno, dbo.customer.chessisno, dbo.customer.datepurchased, dbo.customer.discount, dbo.customer.lastentry, dbo.customer.dueamount, 
                      dbo.customer.creditlimit, dbo.customer.cusgtn, dbo.TmpInvTra.grnRate, dbo.STOCKMASTER.description AS STOCKMASTER_description, 
                      dbo.STOCKMASTER.type AS STOCKMASTER_type, dbo.TmpInvoice.jobsheet, dbo.STOCKMASTER.catagory, CAST('INV' + LTRIM(STR(dbo.TmpInvoice.no)) 
                      AS VARCHAR(20)) AS reference, dbo.TmpInvTra.id AS sysid, dbo.TmpInvTra.lock, dbo.TmpInvoice.lock AS lock1, dbo.TmpInvTra.couponNo, dbo.TmpInvTra.[return], 
                      dbo.TmpInvoice.[user], dbo.TmpInvoice.paidby, dbo.TmpInvTra.discount1, dbo.STOCKMASTER.supcode, dbo.TmpInvTra.trdate, dbo.TmpInvoice.SetDiscount, 
                      dbo.workers.description AS Worker, dbo.suplier.name AS SupName, dbo.STOCKMASTER.ItmType, dbo.customer.Category AS CusCate, dbo.TmpInvoice.Remark, 
                      dbo.TmpInvTra.discount2Type, dbo.TmpInvoice.InvType, dbo.TmpInvoice.Computer, dbo.TmpInvoice.CashRec, dbo.STOCKMASTER.NameSinhala, '0' AS Tmp, 
                      dbo.STOCKMASTER.Note, dbo.STOCKMASTER.location, dbo.catagory.description AS CatDesc, dbo.TmpInvTra.Rate AS OrgSelRate, 
                      dbo.CusCategory.Description AS CusCatDesc
FROM         dbo.Model RIGHT OUTER JOIN
                      dbo.CusCategory RIGHT OUTER JOIN
                      dbo.customer ON dbo.CusCategory.Code = dbo.customer.Category ON dbo.Model.code = dbo.customer.model RIGHT OUTER JOIN
                      dbo.suplier RIGHT OUTER JOIN
                      dbo.STOCKMASTER LEFT OUTER JOIN
                      dbo.catagory ON dbo.STOCKMASTER.catagory = dbo.catagory.code ON dbo.suplier.code = dbo.STOCKMASTER.supcode RIGHT OUTER JOIN
                      dbo.TmpInvoice LEFT OUTER JOIN
                      dbo.workers ON dbo.TmpInvoice.jobdone = dbo.workers.code LEFT OUTER JOIN
                      dbo.TmpInvTra ON dbo.TmpInvoice.no = dbo.TmpInvTra.no ON dbo.STOCKMASTER.code = dbo.TmpInvTra.code ON 
                      dbo.customer.code = dbo.TmpInvoice.cuscode LEFT OUTER JOIN
                      dbo.Brand ON dbo.customer.brand = dbo.Brand.code
ORDER BY INVOICE_NO
GO
/****** Object:  Table [dbo].[Document]    Script Date: 18/04/2026 15:05:22 ******/
SET ANSI_NULLS ON
GO
SET QUOTED_IDENTIFIER ON
GO
CREATE TABLE [dbo].[Document](
	[Ref] [char](3) NULL,
	[Doc] [numeric](18, 0) NULL,
	[id] [numeric](18, 0) IDENTITY(1,1) NOT NULL,
	[Type] [int] NOT NULL
) ON [PRIMARY]
GO
/****** Object:  View [dbo].[DocumentQuery]    Script Date: 18/04/2026 15:05:22 ******/
SET ANSI_NULLS ON
GO
SET QUOTED_IDENTIFIER ON
GO
CREATE VIEW [dbo].[DocumentQuery]
AS
SELECT     Ref + CAST(LTRIM(STR(Doc)) AS VARCHAR(20)) AS reference, id
FROM         dbo.Document
WHERE     (Type = 1)
GO
/****** Object:  View [dbo].[MasterQuery]    Script Date: 18/04/2026 15:05:22 ******/
SET ANSI_NULLS ON
GO
SET QUOTED_IDENTIFIER ON
GO
CREATE  VIEW [dbo].[MasterQuery]
AS
SELECT     dbo.STOCKMASTER.code, dbo.STOCKMASTER.description, dbo.STOCKMASTER.selling, dbo.STOCKMASTER.quantity, dbo.STOCKMASTER.[value], 
                      dbo.STOCKMASTER.catagory, dbo.catagory.description AS catDec, dbo.STOCKMASTER.location, dbo.STOCKMASTER.reorder, dbo.STOCKMASTER.type, 
                      dbo.STOCKMASTER.bikename, dbo.STOCKMASTER.bikename1, dbo.STOCKMASTER.bikename2, dbo.STOCKMASTER.bikename3, dbo.STOCKMASTER.loc1qty, 
                      dbo.STOCKMASTER.loc2qty, dbo.STOCKMASTER.loc3qty, dbo.STOCKMASTER.loc1val, dbo.STOCKMASTER.loc2val, dbo.STOCKMASTER.loc3val, 
                      dbo.STOCKMASTER.loc1loc, dbo.STOCKMASTER.loc2loc, dbo.STOCKMASTER.loc3loc, dbo.STOCKMASTER.oldprice, dbo.STOCKMASTER.supcode, dbo.suplier.name, 
                      dbo.suplier.address, dbo.suplier.telephone, dbo.suplier.telephone1, dbo.STOCKMASTER.PriceUpdateDate
FROM         dbo.STOCKMASTER LEFT OUTER JOIN
                      dbo.catagory ON dbo.STOCKMASTER.catagory = dbo.catagory.code LEFT OUTER JOIN
                      dbo.suplier ON dbo.STOCKMASTER.supcode = dbo.suplier.code
GO
/****** Object:  Table [dbo].[menues]    Script Date: 18/04/2026 15:05:22 ******/
SET ANSI_NULLS ON
GO
SET QUOTED_IDENTIFIER ON
GO
CREATE TABLE [dbo].[menues](
	[menu] [nvarchar](25) NOT NULL,
	[menuname] [nvarchar](150) NULL,
	[ID] [numeric](18, 0) IDENTITY(1,1) NOT NULL,
 CONSTRAINT [PK_menues] PRIMARY KEY NONCLUSTERED 
(
	[menu] ASC
)WITH (PAD_INDEX = OFF, STATISTICS_NORECOMPUTE = OFF, IGNORE_DUP_KEY = OFF, ALLOW_ROW_LOCKS = ON, ALLOW_PAGE_LOCKS = ON, OPTIMIZE_FOR_SEQUENTIAL_KEY = OFF) ON [PRIMARY]
) ON [PRIMARY]
GO
SET ANSI_PADDING ON
GO
/****** Object:  Index [IX_menues]    Script Date: 18/04/2026 15:05:22 ******/
CREATE CLUSTERED INDEX [IX_menues] ON [dbo].[menues]
(
	[menu] ASC,
	[menuname] ASC
)WITH (PAD_INDEX = OFF, STATISTICS_NORECOMPUTE = OFF, SORT_IN_TEMPDB = OFF, DROP_EXISTING = OFF, ONLINE = OFF, ALLOW_ROW_LOCKS = ON, ALLOW_PAGE_LOCKS = ON, OPTIMIZE_FOR_SEQUENTIAL_KEY = OFF) ON [PRIMARY]
GO
/****** Object:  Table [dbo].[UserRights]    Script Date: 18/04/2026 15:05:22 ******/
SET ANSI_NULLS ON
GO
SET QUOTED_IDENTIFIER ON
GO
CREATE TABLE [dbo].[UserRights](
	[user] [nvarchar](10) NULL,
	[menu] [nvarchar](50) NULL,
	[ID] [numeric](18, 0) IDENTITY(1,1) NOT NULL
) ON [PRIMARY]
GO
SET ANSI_PADDING ON
GO
/****** Object:  Index [IX_UserRights]    Script Date: 18/04/2026 15:05:22 ******/
CREATE CLUSTERED INDEX [IX_UserRights] ON [dbo].[UserRights]
(
	[user] ASC
)WITH (PAD_INDEX = OFF, STATISTICS_NORECOMPUTE = OFF, SORT_IN_TEMPDB = OFF, DROP_EXISTING = OFF, ONLINE = OFF, ALLOW_ROW_LOCKS = ON, ALLOW_PAGE_LOCKS = ON, OPTIMIZE_FOR_SEQUENTIAL_KEY = OFF) ON [PRIMARY]
GO
/****** Object:  View [dbo].[userViwer]    Script Date: 18/04/2026 15:05:22 ******/
SET ANSI_NULLS ON
GO
SET QUOTED_IDENTIFIER ON
GO
CREATE VIEW [dbo].[userViwer]
AS
SELECT     dbo.UserRights.[user], dbo.UserRights.menu, dbo.menues.menuname
FROM         dbo.UserRights INNER JOIN
                      dbo.menues ON dbo.UserRights.menu = dbo.menues.menu
GO
/****** Object:  Table [dbo].[ProdNoteHeader]    Script Date: 18/04/2026 15:05:22 ******/
SET ANSI_NULLS ON
GO
SET QUOTED_IDENTIFIER ON
GO
CREATE TABLE [dbo].[ProdNoteHeader](
	[PNN] [numeric](18, 0) IDENTITY(1,1) NOT NULL,
	[Date] [smalldatetime] NOT NULL,
	[User] [nchar](10) NOT NULL,
	[Cancel] [int] NOT NULL
) ON [PRIMARY]
GO
/****** Object:  Table [dbo].[ProdNote]    Script Date: 18/04/2026 15:05:22 ******/
SET ANSI_NULLS ON
GO
SET QUOTED_IDENTIFIER ON
GO
CREATE TABLE [dbo].[ProdNote](
	[PNN] [numeric](18, 0) NOT NULL,
	[MainProduct] [nchar](25) NOT NULL,
	[MaterialProduct] [nchar](25) NOT NULL,
	[FIQty] [float] NOT NULL,
	[RMQty] [float] NOT NULL,
	[BOQQty] [float] NOT NULL,
	[Cost] [float] NOT NULL,
	[Type] [int] NOT NULL,
	[TransType] [int] NOT NULL,
	[RtnQty] [float] NOT NULL
) ON [PRIMARY]
GO
/****** Object:  View [dbo].[vwProdNote]    Script Date: 18/04/2026 15:05:22 ******/
SET ANSI_NULLS ON
GO
SET QUOTED_IDENTIFIER ON
GO
CREATE VIEW [dbo].[vwProdNote]
AS
SELECT     dbo.ProdNoteHeader.PNN, dbo.ProdNoteHeader.[Date], dbo.ProdNoteHeader.[User], dbo.ProdNote.MainProduct, STOCKMASTER_1.description AS MainDesc, 
                      dbo.ProdNote.MaterialProduct, dbo.STOCKMASTER.description AS MateDesc, dbo.ProdNote.FIQty, dbo.ProdNote.RMQty, dbo.ProdNote.BOQQty, dbo.ProdNote.Cost, 
                      dbo.ProdNote.Type, dbo.ProdNoteHeader.Cancel, CAST('PDN' + LTRIM(STR(dbo.ProdNoteHeader.PNN)) AS VARCHAR(20)) AS reference, dbo.ProdNote.RtnQty, 
                      dbo.ProdNote.TransType
FROM         dbo.ProdNoteHeader LEFT OUTER JOIN
                      dbo.ProdNote LEFT OUTER JOIN
                      dbo.STOCKMASTER ON dbo.ProdNote.MaterialProduct = dbo.STOCKMASTER.code LEFT OUTER JOIN
                      dbo.STOCKMASTER STOCKMASTER_1 ON dbo.ProdNote.MainProduct = STOCKMASTER_1.code ON dbo.ProdNoteHeader.PNN = dbo.ProdNote.PNN
WHERE     (dbo.ProdNote.RtnQty > - 1)
GO
/****** Object:  Table [dbo].[StockAsAt]    Script Date: 18/04/2026 15:05:22 ******/
SET ANSI_NULLS ON
GO
SET QUOTED_IDENTIFIER ON
GO
CREATE TABLE [dbo].[StockAsAt](
	[Code] [nvarchar](25) NULL,
	[Qty] [float] NULL,
	[Value] [float] NULL,
	[doc] [char](4) NULL
) ON [PRIMARY]
GO
/****** Object:  View [dbo].[Vw_StockAsAt]    Script Date: 18/04/2026 15:05:22 ******/
SET ANSI_NULLS ON
GO
SET QUOTED_IDENTIFIER ON
GO
CREATE VIEW [dbo].[Vw_StockAsAt]
AS
SELECT     dbo.StockAsAt.Code, dbo.STOCKMASTER.description, SUM(dbo.StockAsAt.Qty) AS Qty, SUM(dbo.StockAsAt.[Value]) AS [Value], 
                      dbo.catagory.description AS catagery
FROM         dbo.STOCKMASTER LEFT OUTER JOIN
                      dbo.catagory ON dbo.STOCKMASTER.catagory = dbo.catagory.code RIGHT OUTER JOIN
                      dbo.StockAsAt ON dbo.STOCKMASTER.code = dbo.StockAsAt.Code
GROUP BY dbo.StockAsAt.Code, dbo.STOCKMASTER.description, dbo.catagory.description
GO
/****** Object:  View [dbo].[vwInvReturns]    Script Date: 18/04/2026 15:05:22 ******/
SET ANSI_NULLS ON
GO
SET QUOTED_IDENTIFIER ON
GO
CREATE VIEW [dbo].[vwInvReturns]
AS
SELECT     dbo.InvReturn.No, dbo.InvReturn.Date, dbo.InvReturn.Customer, dbo.customer.name, dbo.InvReturn.Code, STOCKMASTER_2.description, dbo.InvReturn.Qty, 
                      dbo.InvReturn.Rate, dbo.InvReturn.Remark, dbo.InvReturn.Type, ISNULL(dbo.InvReturn.CodeDamage, N'N/A') AS CodeDamage, ISNULL(STOCKMASTER_1.description, 
                      N'N/A') AS ExpDesc, dbo.InvReturn.Cost, CAST('IRT' + LTRIM(STR(dbo.InvReturn.No)) AS VARCHAR(20)) AS Reference, dbo.InvReturn.Qty * dbo.InvReturn.Rate AS Value,
                       dbo.InvReturn.Active, dbo.InvReturn.GroupId, dbo.InvReturn.SupCode, dbo.suplier.name AS SupName, dbo.suplier.address AS SupAddress, 
                      dbo.suplier.telephone AS SupTel, dbo.suplier.telephone1 AS SupTel1, dbo.customer.address, dbo.customer.telephone, dbo.customer.telephone1, 
                      dbo.InvReturn.SerialNo
FROM         dbo.InvReturn LEFT OUTER JOIN
                      dbo.suplier ON dbo.InvReturn.SupCode = dbo.suplier.code LEFT OUTER JOIN
                      dbo.STOCKMASTER AS STOCKMASTER_1 ON dbo.InvReturn.CodeDamage = STOCKMASTER_1.code LEFT OUTER JOIN
                      dbo.customer ON dbo.InvReturn.Customer = dbo.customer.code LEFT OUTER JOIN
                      dbo.STOCKMASTER AS STOCKMASTER_2 ON dbo.InvReturn.Code = STOCKMASTER_2.code
GO
/****** Object:  Table [dbo].[cashhandle]    Script Date: 18/04/2026 15:05:22 ******/
SET ANSI_NULLS ON
GO
SET QUOTED_IDENTIFIER ON
GO
CREATE TABLE [dbo].[cashhandle](
	[ref] [numeric](10, 0) NULL,
	[date] [smalldatetime] NULL,
	[amount] [float] NULL,
	[method] [int] NULL,
	[cheque] [nvarchar](25) NULL,
	[realised] [smalldatetime] NULL,
	[description] [nvarchar](50) NULL,
	[type] [smallint] NULL,
	[redate] [smalldatetime] NULL,
	[type1] [int] NULL,
	[doc] [char](3) NULL,
	[refund] [float] NULL,
	[bankCode] [nvarchar](10) NULL,
	[RecNo] [nvarchar](10) NULL,
	[id] [numeric](10, 0) IDENTITY(1,1) NOT NULL,
	[ExpType] [nvarchar](10) NULL,
	[Category] [nvarchar](10) NULL,
	[InvType] [int] NULL,
	[CashRec] [float] NULL,
	[Deposited] [int] NULL,
	[Depositedon] [smalldatetime] NOT NULL,
	[DocId] [numeric](18, 0) NULL
) ON [PRIMARY]
GO
/****** Object:  Index [IX_cashhandle]    Script Date: 18/04/2026 15:05:22 ******/
CREATE CLUSTERED INDEX [IX_cashhandle] ON [dbo].[cashhandle]
(
	[date] ASC
)WITH (PAD_INDEX = OFF, STATISTICS_NORECOMPUTE = OFF, SORT_IN_TEMPDB = OFF, DROP_EXISTING = OFF, ONLINE = OFF, ALLOW_ROW_LOCKS = ON, ALLOW_PAGE_LOCKS = ON, OPTIMIZE_FOR_SEQUENTIAL_KEY = OFF) ON [PRIMARY]
GO
/****** Object:  Table [dbo].[Bank]    Script Date: 18/04/2026 15:05:22 ******/
SET ANSI_NULLS ON
GO
SET QUOTED_IDENTIFIER ON
GO
CREATE TABLE [dbo].[Bank](
	[code] [nvarchar](10) NOT NULL,
	[description] [nvarchar](50) NULL,
	[Balance] [float] NULL,
	[ID] [numeric](18, 0) IDENTITY(1,1) NOT NULL,
 CONSTRAINT [PK_Bank] PRIMARY KEY CLUSTERED 
(
	[code] ASC
)WITH (PAD_INDEX = OFF, STATISTICS_NORECOMPUTE = OFF, IGNORE_DUP_KEY = OFF, ALLOW_ROW_LOCKS = ON, ALLOW_PAGE_LOCKS = ON, OPTIMIZE_FOR_SEQUENTIAL_KEY = OFF) ON [PRIMARY]
) ON [PRIMARY]
GO
/****** Object:  View [dbo].[BankExpenses]    Script Date: 18/04/2026 15:05:22 ******/
SET ANSI_NULLS ON
GO
SET QUOTED_IDENTIFIER ON
GO
CREATE VIEW [dbo].[BankExpenses]
AS
SELECT     dbo.cashhandle.bankCode, dbo.Bank.description AS Bank, dbo.cashhandle.date, dbo.cashhandle.description, 
                      dbo.cashhandle.amount - dbo.cashhandle.refund AS amount, dbo.Bank.Balance, dbo.cashhandle.ref, dbo.cashhandle.doc, dbo.cashhandle.cheque, 
                      dbo.cashhandle.Deposited, dbo.cashhandle.Depositedon
FROM         dbo.cashhandle LEFT OUTER JOIN
                      dbo.Bank ON dbo.cashhandle.bankCode = dbo.Bank.code
WHERE     (dbo.cashhandle.bankCode <> 'N/A') AND (dbo.cashhandle.ref = 0)
GO
/****** Object:  View [dbo].[VWstk]    Script Date: 18/04/2026 15:05:22 ******/
SET ANSI_NULLS ON
GO
SET QUOTED_IDENTIFIER ON
GO
CREATE VIEW [dbo].[VWstk]
AS
SELECT     code, description, catagory, quantity, value, selling, selling1, selling2
FROM         dbo.STOCKMASTER
WHERE     (quantity <> 0)
GO
/****** Object:  Table [dbo].[ShipmentOrderItems]    Script Date: 18/04/2026 15:05:22 ******/
SET ANSI_NULLS ON
GO
SET QUOTED_IDENTIFIER ON
GO
CREATE TABLE [dbo].[ShipmentOrderItems](
	[OrderRef] [nchar](40) NULL,
	[ItemCode] [nchar](50) NULL
) ON [PRIMARY]
GO
/****** Object:  Table [dbo].[ShipmentOrders]    Script Date: 18/04/2026 15:05:22 ******/
SET ANSI_NULLS ON
GO
SET QUOTED_IDENTIFIER ON
GO
CREATE TABLE [dbo].[ShipmentOrders](
	[OrderRef] [nchar](40) NULL,
	[CreatedDate] [smalldatetime] NULL,
	[OrderType] [nchar](2) NULL,
	[Id] [numeric](9, 0) IDENTITY(1,1) NOT NULL
) ON [PRIMARY]
GO
/****** Object:  View [dbo].[vwShipmentOrderItems]    Script Date: 18/04/2026 15:05:22 ******/
SET ANSI_NULLS ON
GO
SET QUOTED_IDENTIFIER ON
GO
CREATE VIEW [dbo].[vwShipmentOrderItems]
AS
SELECT     dbo.ShipmentOrders.OrderRef, dbo.ShipmentOrders.CreatedDate, dbo.ShipmentOrders.OrderType, dbo.ShipmentOrderItems.ItemCode, 
                      dbo.STOCKMASTER.description, dbo.STOCKMASTER.selling, dbo.STOCKMASTER.Status, dbo.STOCKMASTER.quantity, 
                      CASE dbo.STOCKMASTER.LstGrnDate WHEN '1/1/1900' THEN '' ELSE LTRIM(STR(MONTH(dbo.STOCKMASTER.LstGrnDate))) 
                      + '/' + LTRIM(STR(YEAR(dbo.STOCKMASTER.LstGrnDate))) END AS LstGrnDate
FROM         dbo.ShipmentOrderItems LEFT OUTER JOIN
                      dbo.STOCKMASTER ON dbo.ShipmentOrderItems.ItemCode = dbo.STOCKMASTER.code LEFT OUTER JOIN
                      dbo.ShipmentOrders ON dbo.ShipmentOrderItems.OrderRef = dbo.ShipmentOrders.OrderRef
WHERE     (dbo.STOCKMASTER.Status = 'A')
GO
/****** Object:  View [dbo].[InvoiceHead]    Script Date: 18/04/2026 15:05:22 ******/
SET ANSI_NULLS ON
GO
SET QUOTED_IDENTIFIER ON
GO
CREATE VIEW [dbo].[InvoiceHead]
AS
SELECT     dbo.invoice.no, dbo.invoice.cuscode, dbo.invoice.date, dbo.invoice.meter, dbo.invoice.jobdone, dbo.invoice.value, dbo.invoice.cusname, dbo.invoice.regcus, 
                      dbo.invoice.paid, dbo.invoice.systemref, dbo.invoice.jobsheet, dbo.invoice.lock, dbo.invoice.paidby, dbo.invoice.[user], dbo.invoice.SetDiscount, dbo.invoice.Remark, 
                      dbo.customer.code, dbo.customer.name, dbo.customer.address, dbo.customer.telephone, dbo.customer.telephone1, dbo.customer.brand, dbo.customer.model, 
                      dbo.customer.vehicleno, dbo.customer.engineno, dbo.customer.chessisno, dbo.customer.datepurchased, dbo.customer.discount, dbo.customer.lastentry, 
                      dbo.customer.dueamount, dbo.customer.creditlimit, dbo.customer.cusgtn, dbo.customer.BadDetor, dbo.customer.Route, dbo.customer.ID, dbo.customer.CreditPeriod, 
                      dbo.customer.Category AS CusCate
FROM         dbo.customer RIGHT OUTER JOIN
                      dbo.invoice ON dbo.customer.code = dbo.invoice.cuscode
GO
/****** Object:  View [dbo].[Vw_InvTra]    Script Date: 18/04/2026 15:05:22 ******/
SET ANSI_NULLS ON
GO
SET QUOTED_IDENTIFIER ON
GO
CREATE VIEW [dbo].[Vw_InvTra]
AS
SELECT     dbo.invtra.no, dbo.invtra.code, dbo.invtra.description, dbo.invtra.SellingRate, dbo.invtra.qty, dbo.invtra.discount, dbo.invtra.value, dbo.invtra.type, dbo.invtra.grnRate, 
                      dbo.invtra.[return], dbo.invtra.id, dbo.invtra.lock, ISNULL(dbo.STOCKMASTER.ItmType, 0) AS ItmType, dbo.invtra.Rate AS OrgSelRate, dbo.invtra.cusWaranty, 
                      dbo.invtra.EntryType, dbo.invtra.GroupCode, dbo.invtra.BOXNO, dbo.invtra.RONO, dbo.invtra.MACHINENO, dbo.invtra.TANKNO, dbo.invtra.couponNo
FROM         dbo.invtra LEFT OUTER JOIN
                      dbo.STOCKMASTER ON dbo.invtra.code = dbo.STOCKMASTER.code
GO
/****** Object:  View [dbo].[Detors]    Script Date: 18/04/2026 15:05:22 ******/
SET ANSI_NULLS ON
GO
SET QUOTED_IDENTIFIER ON
GO
CREATE VIEW [dbo].[Detors]
AS
SELECT     TOP 100 PERCENT ref, SUM(amount) AS amount
FROM         dbo.cashhandle
WHERE     (ref > 0) AND (doc = 'INV')
GROUP BY ref
ORDER BY ref
GO
/****** Object:  View [dbo].[Coupon]    Script Date: 18/04/2026 15:05:22 ******/
SET ANSI_NULLS ON
GO
SET QUOTED_IDENTIFIER ON
GO
CREATE VIEW [dbo].[Coupon]
AS
SELECT     TOP 100 PERCENT dbo.invtra.[no], dbo.invtra.code, dbo.invtra.description, dbo.invtra.[value], dbo.invtra.couponNo, dbo.invoice.paid, 
                      dbo.invoice.[value] AS inv_val
FROM         dbo.invtra RIGHT OUTER JOIN
                      dbo.invoice ON dbo.invtra.[no] = dbo.invoice.[no]
WHERE     (LEFT(dbo.invtra.code, 4) IN ('FREE'))
ORDER BY dbo.invtra.[no]
GO
/****** Object:  Table [dbo].[CatalogTra]    Script Date: 18/04/2026 15:05:22 ******/
SET ANSI_NULLS ON
GO
SET QUOTED_IDENTIFIER ON
GO
CREATE TABLE [dbo].[CatalogTra](
	[ID] [numeric](18, 0) IDENTITY(1,1) NOT NULL,
	[code] [nvarchar](25) NOT NULL,
	[CatId] [int] NULL,
	[CatRef] [int] NULL,
	[ReqQty1] [float] NULL,
	[ReqQty2] [float] NULL
) ON [PRIMARY]
GO
SET ANSI_PADDING ON
GO
/****** Object:  Index [IX_CatalogTra]    Script Date: 18/04/2026 15:05:22 ******/
CREATE CLUSTERED INDEX [IX_CatalogTra] ON [dbo].[CatalogTra]
(
	[CatId] ASC,
	[code] ASC
)WITH (PAD_INDEX = OFF, STATISTICS_NORECOMPUTE = OFF, SORT_IN_TEMPDB = OFF, DROP_EXISTING = OFF, ONLINE = OFF, ALLOW_ROW_LOCKS = ON, ALLOW_PAGE_LOCKS = ON, OPTIMIZE_FOR_SEQUENTIAL_KEY = OFF) ON [PRIMARY]
GO
/****** Object:  View [dbo].[vwCatalog]    Script Date: 18/04/2026 15:05:22 ******/
SET ANSI_NULLS ON
GO
SET QUOTED_IDENTIFIER ON
GO
CREATE VIEW [dbo].[vwCatalog]
AS
SELECT     dbo.CatalogTra.code, dbo.STOCKMASTER.description, dbo.CatalogTra.CatId, dbo.CatalogTra.CatRef, dbo.CatalogTra.ReqQty1, dbo.CatalogTra.ReqQty2, 
                      dbo.STOCKMASTER.location, dbo.STOCKMASTER.quantity, dbo.STOCKMASTER.selling, dbo.STOCKMASTER.type
FROM         dbo.CatalogTra LEFT OUTER JOIN
                      dbo.STOCKMASTER ON dbo.CatalogTra.code = dbo.STOCKMASTER.code
GO
/****** Object:  Table [dbo].[estimate]    Script Date: 18/04/2026 15:05:22 ******/
SET ANSI_NULLS ON
GO
SET QUOTED_IDENTIFIER ON
GO
CREATE TABLE [dbo].[estimate](
	[no] [numeric](10, 0) IDENTITY(1,1) NOT NULL,
	[cuscode] [nvarchar](20) NULL,
	[date] [smalldatetime] NULL,
	[time] [nvarchar](50) NULL,
	[cusname] [nvarchar](50) NULL,
	[regcus] [smallint] NULL,
	[remark] [nvarchar](100) NULL,
	[Type] [int] NULL,
	[InsCom] [nchar](5) NULL
) ON [PRIMARY]
GO
/****** Object:  Index [IX_estimate]    Script Date: 18/04/2026 15:05:22 ******/
CREATE CLUSTERED INDEX [IX_estimate] ON [dbo].[estimate]
(
	[no] ASC
)WITH (PAD_INDEX = OFF, STATISTICS_NORECOMPUTE = OFF, SORT_IN_TEMPDB = OFF, DROP_EXISTING = OFF, ONLINE = OFF, ALLOW_ROW_LOCKS = ON, ALLOW_PAGE_LOCKS = ON, OPTIMIZE_FOR_SEQUENTIAL_KEY = OFF) ON [PRIMARY]
GO
/****** Object:  Table [dbo].[Color]    Script Date: 18/04/2026 15:05:22 ******/
SET ANSI_NULLS ON
GO
SET QUOTED_IDENTIFIER ON
GO
CREATE TABLE [dbo].[Color](
	[code] [nvarchar](50) NOT NULL,
	[description] [nvarchar](50) NULL,
	[ID] [numeric](18, 0) IDENTITY(1,1) NOT NULL,
 CONSTRAINT [PK_Color] PRIMARY KEY CLUSTERED 
(
	[code] ASC
)WITH (PAD_INDEX = OFF, STATISTICS_NORECOMPUTE = OFF, IGNORE_DUP_KEY = OFF, ALLOW_ROW_LOCKS = ON, ALLOW_PAGE_LOCKS = ON, OPTIMIZE_FOR_SEQUENTIAL_KEY = OFF) ON [PRIMARY]
) ON [PRIMARY]
GO
/****** Object:  Table [dbo].[esttra]    Script Date: 18/04/2026 15:05:22 ******/
SET ANSI_NULLS ON
GO
SET QUOTED_IDENTIFIER ON
GO
CREATE TABLE [dbo].[esttra](
	[no] [numeric](10, 0) NULL,
	[code] [nvarchar](25) NULL,
	[qty] [float] NULL,
	[type] [int] NOT NULL,
	[SellingRate] [float] NULL,
	[discount] [float] NULL,
	[description] [nvarchar](75) NULL,
	[group] [int] NULL,
	[FixCharges] [float] NULL,
	[id] [numeric](10, 0) IDENTITY(1,1) NOT NULL,
	[Approved] [float] NULL,
	[OrgSel] [float] NULL
) ON [PRIMARY]
GO
/****** Object:  Index [IX_esttra]    Script Date: 18/04/2026 15:05:22 ******/
CREATE CLUSTERED INDEX [IX_esttra] ON [dbo].[esttra]
(
	[no] ASC
)WITH (PAD_INDEX = OFF, STATISTICS_NORECOMPUTE = OFF, SORT_IN_TEMPDB = OFF, DROP_EXISTING = OFF, ONLINE = OFF, ALLOW_ROW_LOCKS = ON, ALLOW_PAGE_LOCKS = ON, OPTIMIZE_FOR_SEQUENTIAL_KEY = OFF) ON [PRIMARY]
GO
/****** Object:  Table [dbo].[InsuranceCompany]    Script Date: 18/04/2026 15:05:22 ******/
SET ANSI_NULLS ON
GO
SET QUOTED_IDENTIFIER ON
GO
CREATE TABLE [dbo].[InsuranceCompany](
	[code] [nvarchar](5) NOT NULL,
	[name] [nvarchar](50) NULL,
	[address] [nvarchar](100) NULL,
	[telephone] [nvarchar](10) NULL,
	[telephone1] [nvarchar](10) NULL,
	[ID] [numeric](18, 0) IDENTITY(1,1) NOT NULL,
 CONSTRAINT [PK_InsuranceCompany] PRIMARY KEY CLUSTERED 
(
	[code] ASC
)WITH (PAD_INDEX = OFF, STATISTICS_NORECOMPUTE = OFF, IGNORE_DUP_KEY = OFF, ALLOW_ROW_LOCKS = ON, ALLOW_PAGE_LOCKS = ON, OPTIMIZE_FOR_SEQUENTIAL_KEY = OFF) ON [PRIMARY]
) ON [PRIMARY]
GO
/****** Object:  View [dbo].[estimateQuery]    Script Date: 18/04/2026 15:05:22 ******/
SET ANSI_NULLS ON
GO
SET QUOTED_IDENTIFIER ON
GO
CREATE VIEW [dbo].[estimateQuery]
AS
SELECT     dbo.esttra.no AS esttra_no, dbo.esttra.code, dbo.esttra.qty, dbo.esttra.type, dbo.esttra.SellingRate, dbo.esttra.description, dbo.estimate.no AS estimate_no, 
                      dbo.estimate.cuscode, dbo.estimate.date, dbo.estimate.regcus, dbo.estimate.cusname, dbo.customer.name, dbo.customer.address, dbo.customer.telephone, 
                      dbo.customer.telephone1, dbo.customer.brand, dbo.customer.model, dbo.customer.vehicleno, dbo.customer.engineno, dbo.customer.chessisno, 
                      dbo.customer.datepurchased, dbo.customer.discount, dbo.STOCKMASTER.description AS mas_description, dbo.STOCKMASTER.type AS mas_type, 
                      dbo.esttra.discount AS esttra_Disc, dbo.STOCKMASTER.quantity, dbo.STOCKMASTER.location, dbo.estimate.remark, dbo.esttra.[group], dbo.esttra.FixCharges, 
                      dbo.esttra.Approved, dbo.estimate.Type AS estType, dbo.InsuranceCompany.name AS InsName, dbo.customer.Color, dbo.customer.YearMake, 
                      dbo.Color.description AS ColDesc, dbo.esttra.OrgSel, dbo.esttra.id
FROM         dbo.customer LEFT OUTER JOIN
                      dbo.Color ON dbo.customer.Color = dbo.Color.code RIGHT OUTER JOIN
                      dbo.estimate LEFT OUTER JOIN
                      dbo.InsuranceCompany ON dbo.estimate.InsCom = dbo.InsuranceCompany.code ON dbo.customer.code = dbo.estimate.cuscode LEFT OUTER JOIN
                      dbo.STOCKMASTER RIGHT OUTER JOIN
                      dbo.esttra ON dbo.STOCKMASTER.code = dbo.esttra.code ON dbo.estimate.no = dbo.esttra.no
GO
/****** Object:  Table [dbo].[Lable]    Script Date: 18/04/2026 15:05:22 ******/
SET ANSI_NULLS ON
GO
SET QUOTED_IDENTIFIER ON
GO
CREATE TABLE [dbo].[Lable](
	[CODE] [nvarchar](25) NULL,
	[PACKQTY] [float] NULL,
	[COST] [float] NULL,
	[SUPPCODE] [nchar](10) NULL,
	[GRNDATE] [smalldatetime] NULL,
	[GRNRECAMOUNT] [float] NULL,
	[GRNDISC] [float] NULL
) ON [PRIMARY]
GO
SET ANSI_PADDING ON
GO
/****** Object:  Index [IX_Lable]    Script Date: 18/04/2026 15:05:22 ******/
CREATE CLUSTERED INDEX [IX_Lable] ON [dbo].[Lable]
(
	[CODE] ASC
)WITH (PAD_INDEX = OFF, STATISTICS_NORECOMPUTE = OFF, SORT_IN_TEMPDB = OFF, DROP_EXISTING = OFF, ONLINE = OFF, ALLOW_ROW_LOCKS = ON, ALLOW_PAGE_LOCKS = ON, OPTIMIZE_FOR_SEQUENTIAL_KEY = OFF) ON [PRIMARY]
GO
/****** Object:  View [dbo].[vwLable]    Script Date: 18/04/2026 15:05:22 ******/
SET ANSI_NULLS ON
GO
SET QUOTED_IDENTIFIER ON
GO
CREATE VIEW [dbo].[vwLable]
AS
SELECT     dbo.Lable.CODE, dbo.STOCKMASTER.description, dbo.STOCKMASTER.barcode, dbo.Lable.PACKQTY, dbo.Lable.COST, dbo.STOCKMASTER.selling, 
                      dbo.Lable.SUPPCODE, dbo.Lable.GRNDATE, dbo.Lable.GRNRECAMOUNT, dbo.Lable.GRNDISC, dbo.STOCKMASTER.RoundOff, 
                      dbo.STOCKMASTER.RoundDirection, dbo.STOCKMASTER.DiscountRs, dbo.STOCKMASTER.discount, dbo.STOCKMASTER.location
FROM         dbo.Lable INNER JOIN
                      dbo.STOCKMASTER ON dbo.Lable.CODE = dbo.STOCKMASTER.code

GO
/****** Object:  Table [dbo].[BankDeposit]    Script Date: 18/04/2026 15:05:22 ******/
SET ANSI_NULLS ON
GO
SET QUOTED_IDENTIFIER ON
GO
CREATE TABLE [dbo].[BankDeposit](
	[BankCode] [nvarchar](10) NULL,
	[Date] [smalldatetime] NULL,
	[ChequeNo] [nvarchar](50) NOT NULL,
	[Amount] [float] NULL,
	[TYPE] [int] NULL,
	[ID] [numeric](18, 0) IDENTITY(1,1) NOT NULL,
	[RealizedOn] [smalldatetime] NOT NULL,
	[CheqBankAcount] [nchar](10) NOT NULL
) ON [PRIMARY]
GO
SET ANSI_PADDING ON
GO
/****** Object:  Index [IX_BankDeposit]    Script Date: 18/04/2026 15:05:22 ******/
CREATE CLUSTERED INDEX [IX_BankDeposit] ON [dbo].[BankDeposit]
(
	[BankCode] ASC
)WITH (PAD_INDEX = OFF, STATISTICS_NORECOMPUTE = OFF, SORT_IN_TEMPDB = OFF, DROP_EXISTING = OFF, ONLINE = OFF, ALLOW_ROW_LOCKS = ON, ALLOW_PAGE_LOCKS = ON, OPTIMIZE_FOR_SEQUENTIAL_KEY = OFF) ON [PRIMARY]
GO
/****** Object:  View [dbo].[vwChequeDetails]    Script Date: 18/04/2026 15:05:22 ******/
SET ANSI_NULLS ON
GO
SET QUOTED_IDENTIFIER ON
GO
CREATE VIEW [dbo].[vwChequeDetails]
AS
SELECT     dbo.BankDeposit.BankCode, dbo.BankDeposit.[Date] AS DepositDate, dbo.BankDeposit.ChequeNo, ISNULL(dbo.BankDeposit.Amount, 0) AS amount, 
                      dbo.BankDeposit.TYPE, dbo.cashhandle.doc, dbo.cashhandle.cheque, dbo.cashhandle.ref, dbo.cashhandle.[date] AS ChequeDate, 
                      dbo.cashhandle.amount AS InvAmount, dbo.cashhandle.realised
FROM         dbo.BankDeposit RIGHT OUTER JOIN
                      dbo.cashhandle ON dbo.BankDeposit.ChequeNo = dbo.cashhandle.cheque
WHERE     (dbo.cashhandle.doc = 'INV') AND (dbo.cashhandle.cheque <> '0')
GO
/****** Object:  Table [dbo].[grentra]    Script Date: 18/04/2026 15:05:22 ******/
SET ANSI_NULLS ON
GO
SET QUOTED_IDENTIFIER ON
GO
CREATE TABLE [dbo].[grentra](
	[no] [numeric](10, 0) NULL,
	[code] [nvarchar](25) NULL,
	[grnqty] [float] NULL,
	[rate] [float] NULL,
	[discount] [float] NULL,
	[value] [float] NULL,
	[traqty] [float] NULL,
	[id] [numeric](18, 0) IDENTITY(1,1) NOT NULL
) ON [PRIMARY]
GO
/****** Object:  Index [IX_grentra]    Script Date: 18/04/2026 15:05:22 ******/
CREATE CLUSTERED INDEX [IX_grentra] ON [dbo].[grentra]
(
	[no] ASC
)WITH (PAD_INDEX = OFF, STATISTICS_NORECOMPUTE = OFF, SORT_IN_TEMPDB = OFF, DROP_EXISTING = OFF, ONLINE = OFF, ALLOW_ROW_LOCKS = ON, ALLOW_PAGE_LOCKS = ON, OPTIMIZE_FOR_SEQUENTIAL_KEY = OFF) ON [PRIMARY]
GO
/****** Object:  View [dbo].[grenQuery]    Script Date: 18/04/2026 15:05:22 ******/
SET ANSI_NULLS ON
GO
SET QUOTED_IDENTIFIER ON
GO
CREATE VIEW [dbo].[grenQuery]
AS
SELECT     dbo.gren.[no], dbo.gren.[no] AS gren_no, dbo.gren.[date], dbo.gren.grnno, dbo.STOCKMASTER.description, dbo.grentra.traqty, dbo.grentra.rate, dbo.grentra.grnqty, 
                      dbo.grentra.code, CAST('GEN' + LTRIM(STR(dbo.gren.[no])) AS VARCHAR(20)) AS reference, dbo.grentra.discount, dbo.grentra.[value], 
                      (dbo.grentra.traqty * dbo.grentra.rate) * ((100 - dbo.grentra.discount) / 100) AS Expr1, dbo.STOCKMASTER.supcode
FROM         dbo.gren RIGHT OUTER JOIN
                      dbo.grentra ON dbo.gren.[no] = dbo.grentra.[no] LEFT OUTER JOIN
                      dbo.STOCKMASTER ON dbo.grentra.code = dbo.STOCKMASTER.code
GO
/****** Object:  Table [dbo].[grn]    Script Date: 18/04/2026 15:05:22 ******/
SET ANSI_NULLS ON
GO
SET QUOTED_IDENTIFIER ON
GO
CREATE TABLE [dbo].[grn](
	[no] [numeric](10, 0) IDENTITY(1,1) NOT NULL,
	[date] [smalldatetime] NULL,
	[supplier] [nvarchar](5) NULL,
	[paidby] [int] NOT NULL,
	[invoice] [nvarchar](21) NULL,
	[time] [nvarchar](25) NULL,
	[grnvalue] [float] NULL,
	[setvalue] [float] NULL,
	[returnvalue] [float] NULL,
	[MasterPO] [nvarchar](50) NULL,
	[UserCode] [nchar](10) NOT NULL
) ON [PRIMARY]
GO
/****** Object:  Index [IX_grn]    Script Date: 18/04/2026 15:05:22 ******/
CREATE CLUSTERED INDEX [IX_grn] ON [dbo].[grn]
(
	[no] ASC
)WITH (PAD_INDEX = OFF, STATISTICS_NORECOMPUTE = OFF, SORT_IN_TEMPDB = OFF, DROP_EXISTING = OFF, ONLINE = OFF, ALLOW_ROW_LOCKS = ON, ALLOW_PAGE_LOCKS = ON, OPTIMIZE_FOR_SEQUENTIAL_KEY = OFF) ON [PRIMARY]
GO
/****** Object:  View [dbo].[GrnHead]    Script Date: 18/04/2026 15:05:22 ******/
SET ANSI_NULLS ON
GO
SET QUOTED_IDENTIFIER ON
GO
CREATE VIEW [dbo].[GrnHead]
AS
SELECT     CAST('GRN' + LTRIM(STR(dbo.grn.[no])) AS VARCHAR(20)) AS grn, dbo.grn.[date], dbo.grn.supplier, dbo.grn.paidby, dbo.grn.invoice, dbo.grn.[time], 
                      dbo.grn.grnvalue, dbo.grn.returnvalue, dbo.suplier.name, dbo.grn.setvalue
FROM         dbo.grn INNER JOIN
                      dbo.suplier ON dbo.grn.supplier = dbo.suplier.code
GO
/****** Object:  Table [dbo].[grntra]    Script Date: 18/04/2026 15:05:22 ******/
SET ANSI_NULLS ON
GO
SET QUOTED_IDENTIFIER ON
GO
CREATE TABLE [dbo].[grntra](
	[no] [numeric](10, 0) NULL,
	[code] [nvarchar](25) NULL,
	[qty] [float] NULL,
	[rate] [float] NULL,
	[tqty] [float] NULL,
	[TVAL] [float] NULL,
	[iqty] [float] NULL,
	[bqty] [float] NULL,
	[discount] [float] NULL,
	[value] [float] NULL,
	[ID] [numeric](10, 0) IDENTITY(1,1) NOT NULL
) ON [PRIMARY]
GO
/****** Object:  Index [IX_grntra]    Script Date: 18/04/2026 15:05:22 ******/
CREATE CLUSTERED INDEX [IX_grntra] ON [dbo].[grntra]
(
	[no] ASC
)WITH (PAD_INDEX = OFF, STATISTICS_NORECOMPUTE = OFF, SORT_IN_TEMPDB = OFF, DROP_EXISTING = OFF, ONLINE = OFF, ALLOW_ROW_LOCKS = ON, ALLOW_PAGE_LOCKS = ON, OPTIMIZE_FOR_SEQUENTIAL_KEY = OFF) ON [PRIMARY]
GO
/****** Object:  View [dbo].[grnQuery]    Script Date: 18/04/2026 15:05:22 ******/
SET ANSI_NULLS ON
GO
SET QUOTED_IDENTIFIER ON
GO
CREATE VIEW [dbo].[grnQuery]
AS
SELECT     TOP 100 PERCENT dbo.grntra.no, dbo.grntra.code, dbo.grntra.qty, dbo.grntra.rate, dbo.grntra.tqty, dbo.grntra.discount, dbo.grn.supplier, dbo.grn.paidby, 
                      dbo.grn.invoice, dbo.grn.date, dbo.grntra.value, dbo.suplier.name, dbo.grntra.no AS grntra_no, dbo.STOCKMASTER.description AS stockmaster_description, 
                      dbo.catagory.description AS catagory_description, CAST('GRN' + LTRIM(STR(dbo.grntra.no)) AS VARCHAR(20)) AS reference, dbo.grn.grnvalue, dbo.grn.returnvalue, 
                      dbo.grntra.TVAL, dbo.STOCKMASTER.supcode, dbo.grn.setvalue, dbo.STOCKMASTER.selling, dbo.grn.MasterPO, dbo.grn.UserCode
FROM         dbo.suplier RIGHT OUTER JOIN
                      dbo.grn ON dbo.suplier.code = dbo.grn.supplier RIGHT OUTER JOIN
                      dbo.grntra ON dbo.grn.no = dbo.grntra.no LEFT OUTER JOIN
                      dbo.catagory RIGHT OUTER JOIN
                      dbo.STOCKMASTER ON dbo.catagory.code = dbo.STOCKMASTER.catagory ON dbo.grntra.code = dbo.STOCKMASTER.code
ORDER BY dbo.grntra.no
GO
/****** Object:  View [dbo].[PaidGrn]    Script Date: 18/04/2026 15:05:22 ******/
SET ANSI_NULLS ON
GO
SET QUOTED_IDENTIFIER ON
GO
CREATE VIEW [dbo].[PaidGrn]
AS
SELECT     doc + LTRIM(STR(ref)) AS grn, [date], amount, method, cheque, realised, description, type, redate, type1, RecNo
FROM         dbo.cashhandle
WHERE     (doc = 'GRN')
GO
/****** Object:  View [dbo].[creditors]    Script Date: 18/04/2026 15:05:22 ******/
SET ANSI_NULLS ON
GO
SET QUOTED_IDENTIFIER ON
GO
CREATE VIEW [dbo].[creditors]
AS
SELECT     dbo.GrnHead.grn, dbo.GrnHead.[date], dbo.GrnHead.supplier, dbo.GrnHead.paidby, dbo.GrnHead.invoice, dbo.GrnHead.grnvalue, dbo.GrnHead.returnvalue, 
                      dbo.PaidGrn.[date] AS paiddate, dbo.PaidGrn.amount, dbo.PaidGrn.cheque, dbo.PaidGrn.realised, dbo.GrnHead.name, dbo.GrnHead.setvalue, 
                      dbo.PaidGrn.RecNo
FROM         dbo.GrnHead LEFT OUTER JOIN
                      dbo.PaidGrn ON dbo.GrnHead.grn = dbo.PaidGrn.grn
GO
/****** Object:  View [dbo].[stkavg]    Script Date: 18/04/2026 15:05:22 ******/
SET ANSI_NULLS ON
GO
SET QUOTED_IDENTIFIER ON
GO
CREATE VIEW [dbo].[stkavg]
AS
SELECT     code, quantity, [value] / quantity AS selRate
FROM         dbo.STOCKMASTER
WHERE     (quantity <> 0)
GO
/****** Object:  Table [dbo].[BackOrderTra]    Script Date: 18/04/2026 15:05:22 ******/
SET ANSI_NULLS ON
GO
SET QUOTED_IDENTIFIER ON
GO
CREATE TABLE [dbo].[BackOrderTra](
	[no] [numeric](10, 0) NULL,
	[code] [nvarchar](25) NULL,
	[qty] [float] NULL,
	[ID] [numeric](10, 0) IDENTITY(1,1) NOT NULL
) ON [PRIMARY]
GO
/****** Object:  Table [dbo].[BackOrder]    Script Date: 18/04/2026 15:05:22 ******/
SET ANSI_NULLS ON
GO
SET QUOTED_IDENTIFIER ON
GO
CREATE TABLE [dbo].[BackOrder](
	[no] [numeric](10, 0) IDENTITY(1,1) NOT NULL,
	[date] [smalldatetime] NULL,
	[time] [nvarchar](25) NULL,
	[Customer] [char](10) NULL,
	[InvNo] [numeric](18, 0) NULL
) ON [PRIMARY]
GO
/****** Object:  View [dbo].[VwBackOrder]    Script Date: 18/04/2026 15:05:22 ******/
SET ANSI_NULLS ON
GO
SET QUOTED_IDENTIFIER ON
GO
CREATE VIEW [dbo].[VwBackOrder]
AS
SELECT     dbo.BackOrder.[no], dbo.BackOrder.[date], dbo.BackOrder.[time], dbo.BackOrderTra.code, dbo.STOCKMASTER.description, dbo.BackOrderTra.qty, 
                      dbo.BackOrder.Customer, dbo.customer.name, dbo.customer.address, dbo.customer.telephone, dbo.customer.telephone1, dbo.BackOrder.InvNo, 
                      ISNULL(dbo.invoice.jobdone, '') AS jobdone
FROM         dbo.BackOrder LEFT OUTER JOIN
                      dbo.invoice ON dbo.BackOrder.InvNo = dbo.invoice.[no] LEFT OUTER JOIN
                      dbo.customer ON dbo.BackOrder.Customer = dbo.customer.code LEFT OUTER JOIN
                      dbo.BackOrderTra LEFT OUTER JOIN
                      dbo.STOCKMASTER ON dbo.BackOrderTra.code = dbo.STOCKMASTER.code ON dbo.BackOrder.[no] = dbo.BackOrderTra.[no]
GO
/****** Object:  Table [dbo].[Expiary]    Script Date: 18/04/2026 15:05:22 ******/
SET ANSI_NULLS ON
GO
SET QUOTED_IDENTIFIER ON
GO
CREATE TABLE [dbo].[Expiary](
	[no] [numeric](10, 0) IDENTITY(1,1) NOT NULL,
	[date] [smalldatetime] NULL,
	[supplier] [nvarchar](5) NULL,
	[time] [nvarchar](25) NULL,
	[expvalue] [float] NULL,
	[setvalue] [float] NULL,
	[returnvalue] [float] NULL
) ON [PRIMARY]
GO
/****** Object:  View [dbo].[ExpiaryHead]    Script Date: 18/04/2026 15:05:22 ******/
SET ANSI_NULLS ON
GO
SET QUOTED_IDENTIFIER ON
GO
CREATE VIEW [dbo].[ExpiaryHead]
AS
SELECT     dbo.suplier.name, dbo.Expiary.[no], dbo.Expiary.[date], dbo.Expiary.supplier, dbo.Expiary.[time], dbo.Expiary.expvalue, dbo.Expiary.setvalue, 
                      dbo.Expiary.returnvalue, CAST(dbo.Expiary.[no] AS NVARCHAR(10)) AS RECNO
FROM         dbo.suplier RIGHT OUTER JOIN
                      dbo.Expiary ON dbo.suplier.code = dbo.Expiary.supplier
GO
/****** Object:  Table [dbo].[ExpiaryTra]    Script Date: 18/04/2026 15:05:22 ******/
SET ANSI_NULLS ON
GO
SET QUOTED_IDENTIFIER ON
GO
CREATE TABLE [dbo].[ExpiaryTra](
	[no] [numeric](10, 0) NOT NULL,
	[code] [nvarchar](25) NULL,
	[qty] [float] NULL,
	[cost] [float] NULL,
	[rate] [float] NULL,
	[discount] [float] NULL,
	[rqty] [float] NULL,
	[value] [float] NULL,
	[ID] [numeric](10, 0) IDENTITY(1,1) NOT NULL
) ON [PRIMARY]
GO
/****** Object:  View [dbo].[ExpiaryQuery]    Script Date: 18/04/2026 15:05:22 ******/
SET ANSI_NULLS ON
GO
SET QUOTED_IDENTIFIER ON
GO
CREATE VIEW [dbo].[ExpiaryQuery]
AS
SELECT     TOP 100 PERCENT dbo.ExpiaryTra.[no], dbo.ExpiaryTra.code, dbo.ExpiaryTra.qty, dbo.ExpiaryTra.rate, dbo.ExpiaryTra.discount, dbo.Expiary.supplier, 
                      dbo.Expiary.[date], dbo.ExpiaryTra.[value], dbo.suplier.name, dbo.ExpiaryTra.[no] AS Expiarytra_no, dbo.STOCKMASTER.description AS stockmaster_description, 
                      dbo.catagory.description AS catagory_description, CAST('EXP' + LTRIM(STR(dbo.ExpiaryTra.[no])) AS VARCHAR(20)) AS reference, dbo.Expiary.returnvalue, 
                      dbo.STOCKMASTER.supcode, dbo.Expiary.setvalue, dbo.ExpiaryTra.cost, dbo.ExpiaryTra.rqty, dbo.ExpiaryTra.ID
FROM         dbo.suplier RIGHT OUTER JOIN
                      dbo.Expiary ON dbo.suplier.code = dbo.Expiary.supplier RIGHT OUTER JOIN
                      dbo.ExpiaryTra ON dbo.Expiary.[no] = dbo.ExpiaryTra.[no] LEFT OUTER JOIN
                      dbo.catagory RIGHT OUTER JOIN
                      dbo.STOCKMASTER ON dbo.catagory.code = dbo.STOCKMASTER.catagory ON dbo.ExpiaryTra.code = dbo.STOCKMASTER.code
ORDER BY dbo.ExpiaryTra.[no]
GO
/****** Object:  Table [dbo].[JobGroups]    Script Date: 18/04/2026 15:05:22 ******/
SET ANSI_NULLS ON
GO
SET QUOTED_IDENTIFIER ON
GO
CREATE TABLE [dbo].[JobGroups](
	[JG] [nchar](10) NOT NULL,
	[DESCRPTION] [nchar](25) NOT NULL,
	[CODE] [nchar](25) NOT NULL,
	[QTY] [nchar](10) NOT NULL,
	[DISCOUNT] [float] NOT NULL,
	[TYPE] [float] NOT NULL
) ON [PRIMARY]
GO
/****** Object:  View [dbo].[vwJobGroups]    Script Date: 18/04/2026 15:05:22 ******/
SET ANSI_NULLS ON
GO
SET QUOTED_IDENTIFIER ON
GO
CREATE VIEW [dbo].[vwJobGroups]
AS
SELECT     dbo.JobGroups.JG AS [J.G.], dbo.JobGroups.DESCRPTION AS [J.G. DESC], dbo.JobGroups.CODE AS [ITM.CODE], dbo.STOCKMASTER.description AS [ITM.DESC], 
                      dbo.JobGroups.QTY, dbo.JobGroups.DISCOUNT, dbo.JobGroups.TYPE
FROM         dbo.STOCKMASTER RIGHT OUTER JOIN
                      dbo.JobGroups ON dbo.STOCKMASTER.code = dbo.JobGroups.CODE
GO
/****** Object:  View [dbo].[vwInvTraWarranty]    Script Date: 18/04/2026 15:05:22 ******/
SET ANSI_NULLS ON
GO
SET QUOTED_IDENTIFIER ON
GO
CREATE VIEW [dbo].[vwInvTraWarranty]
AS
SELECT     dbo.invtra.code, dbo.STOCKMASTER.Note, dbo.invtra.[no]
FROM         dbo.invtra LEFT OUTER JOIN
                      dbo.STOCKMASTER ON dbo.invtra.code = dbo.STOCKMASTER.code
GO
/****** Object:  Table [dbo].[gtnSerialTrans]    Script Date: 18/04/2026 15:05:22 ******/
SET ANSI_NULLS ON
GO
SET QUOTED_IDENTIFIER ON
GO
CREATE TABLE [dbo].[gtnSerialTrans](
	[no] [numeric](10, 0) NOT NULL,
	[code] [nvarchar](25) NOT NULL,
	[Qty] [decimal](18, 0) NOT NULL,
	[QtyRtn] [decimal](18, 0) NOT NULL,
	[ID] [numeric](10, 0) IDENTITY(1,1) NOT NULL
) ON [PRIMARY]
GO
/****** Object:  Index [IX_gtnSerialTrans]    Script Date: 18/04/2026 15:05:22 ******/
CREATE CLUSTERED INDEX [IX_gtnSerialTrans] ON [dbo].[gtnSerialTrans]
(
	[no] ASC
)WITH (PAD_INDEX = OFF, STATISTICS_NORECOMPUTE = OFF, SORT_IN_TEMPDB = OFF, DROP_EXISTING = OFF, ONLINE = OFF, ALLOW_ROW_LOCKS = ON, ALLOW_PAGE_LOCKS = ON, OPTIMIZE_FOR_SEQUENTIAL_KEY = OFF) ON [PRIMARY]
GO
/****** Object:  View [dbo].[vwGTNSerial]    Script Date: 18/04/2026 15:05:22 ******/
SET ANSI_NULLS ON
GO
SET QUOTED_IDENTIFIER ON
GO
CREATE VIEW [dbo].[vwGTNSerial]
AS
SELECT     dbo.gtnSerial.no, dbo.gtnSerial.date, dbo.gtnSerial.SystemRef, dbo.gtnSerialTrans.code, dbo.STOCKMASTER.description, dbo.gtnSerialTrans.Qty, 
                      dbo.gtnSerialTrans.QtyRtn, dbo.gtnSerialTrans.ID
FROM         dbo.STOCKMASTER RIGHT OUTER JOIN
                      dbo.gtnSerialTrans ON dbo.STOCKMASTER.code = dbo.gtnSerialTrans.code RIGHT OUTER JOIN
                      dbo.gtnSerial ON dbo.gtnSerialTrans.no = dbo.gtnSerial.no
GO
/****** Object:  Table [dbo].[POCus]    Script Date: 18/04/2026 15:05:22 ******/
SET ANSI_NULLS ON
GO
SET QUOTED_IDENTIFIER ON
GO
CREATE TABLE [dbo].[POCus](
	[no] [numeric](10, 0) IDENTITY(1,1) NOT NULL,
	[date] [smalldatetime] NULL,
	[time] [nvarchar](25) NULL,
	[MainPO] [nvarchar](20) NULL,
	[POUpload] [int] NULL,
	[GRNRaised] [int] NOT NULL,
	[Type] [char](1) NULL,
	[ShipmentRefNo] [char](20) NOT NULL,
	[OrderDate] [smalldatetime] NULL,
	[OrderWeek] [int] NULL
) ON [PRIMARY]
GO
/****** Object:  Table [dbo].[POCusTra]    Script Date: 18/04/2026 15:05:22 ******/
SET ANSI_NULLS ON
GO
SET QUOTED_IDENTIFIER ON
GO
CREATE TABLE [dbo].[POCusTra](
	[MainPO] [nvarchar](20) NULL,
	[CusPO] [nvarchar](18) NULL,
	[CusCode] [nvarchar](20) NULL,
	[Code] [nvarchar](25) NULL,
	[Qty] [float] NULL,
	[QtyIssued] [float] NULL,
	[ID] [numeric](10, 0) IDENTITY(1,1) NOT NULL,
	[DateTr] [smalldatetime] NULL,
	[QtyRec] [float] NOT NULL,
	[QtyBckOrder] [float] NOT NULL,
	[Completed] [int] NOT NULL,
	[TINQty] [float] NOT NULL,
	[TINumber] [nvarchar](20) NOT NULL
) ON [PRIMARY]
GO
/****** Object:  View [dbo].[vwCusPO]    Script Date: 18/04/2026 15:05:22 ******/
SET ANSI_NULLS ON
GO
SET QUOTED_IDENTIFIER ON
GO
CREATE VIEW [dbo].[vwCusPO]
AS
SELECT     dbo.POCusTra.MainPO, dbo.POCusTra.CusCode, dbo.POCus.date, dbo.POCus.time, dbo.customer.name, dbo.customer.address, dbo.customer.telephone, 
                      dbo.customer.telephone1, dbo.STOCKMASTER.code AS ItemCode, dbo.STOCKMASTER.description, dbo.POCusTra.Qty, dbo.STOCKMASTER.selling, dbo.POCusTra.ID, 
                      dbo.POCusTra.CusPO, dbo.POCusTra.DateTr, dbo.POCusTra.QtyIssued, dbo.STOCKMASTER.quantity, dbo.STOCKMASTER.Status, dbo.POCusTra.Completed, 
                      dbo.POCusTra.TINQty, dbo.POCusTra.TINumber, dbo.STOCKMASTER.supcode, dbo.POCus.GRNRaised, dbo.POCus.Type, dbo.POCus.ShipmentRefNo, 
                      dbo.POCus.OrderDate, dbo.POCus.OrderWeek, dbo.STOCKMASTER.ProductLine
FROM         dbo.STOCKMASTER RIGHT OUTER JOIN
                      dbo.POCusTra ON dbo.STOCKMASTER.code = dbo.POCusTra.Code LEFT OUTER JOIN
                      dbo.customer ON dbo.POCusTra.CusCode = dbo.customer.code LEFT OUTER JOIN
                      dbo.POCus ON dbo.POCusTra.MainPO = dbo.POCus.MainPO
GO
/****** Object:  View [dbo].[vwInvRtnTra]    Script Date: 18/04/2026 15:05:22 ******/
SET ANSI_NULLS ON
GO
SET QUOTED_IDENTIFIER ON
GO
CREATE VIEW [dbo].[vwInvRtnTra]
AS
SELECT     dbo.InvReturn.Code, dbo.STOCKMASTER.description, CASE WHEN dbo.InvReturn.Type = 0 THEN 'Primary Product' ELSE 'Expiary Product' END AS Type, 
                      dbo.InvReturn.Qty AS Quantity, dbo.InvReturn.Rate, dbo.InvReturn.Qty * dbo.InvReturn.Rate AS Value, dbo.InvReturn.Cost, 
                      dbo.InvReturn.CodeDamage AS [Damage Code], dbo.InvReturn.Remark, 1 AS Status, dbo.InvReturn.InvTraId AS InvNo, dbo.InvReturn.GroupId, 
                      dbo.InvReturn.No AS InvRtnRowId, dbo.InvReturn.SupCode, dbo.InvReturn.SupRtnNo
FROM         dbo.InvReturn LEFT OUTER JOIN
                      dbo.STOCKMASTER ON dbo.InvReturn.Code = dbo.STOCKMASTER.code
GO
/****** Object:  Table [dbo].[FreeIssueTra]    Script Date: 18/04/2026 15:05:22 ******/
SET ANSI_NULLS ON
GO
SET QUOTED_IDENTIFIER ON
GO
CREATE TABLE [dbo].[FreeIssueTra](
	[no] [numeric](10, 0) NULL,
	[code] [nvarchar](25) NULL,
	[description] [nvarchar](75) NULL,
	[SellingRate] [float] NULL,
	[discount] [float] NULL,
	[discount1] [float] NULL,
	[qty] [float] NULL,
	[value] [float] NULL,
	[type] [smallint] NULL,
	[grnRate] [float] NULL,
	[return] [float] NULL,
	[id] [numeric](10, 0) IDENTITY(1,1) NOT NULL,
	[lock] [float] NULL,
	[couponNo] [float] NULL,
	[trdate] [smalldatetime] NULL,
	[ClaimRef] [char](20) NULL,
	[ClaimQty] [float] NULL
) ON [PRIMARY]
GO
/****** Object:  Table [dbo].[FreeIssue]    Script Date: 18/04/2026 15:05:22 ******/
SET ANSI_NULLS ON
GO
SET QUOTED_IDENTIFIER ON
GO
CREATE TABLE [dbo].[FreeIssue](
	[no] [numeric](10, 0) IDENTITY(1,1) NOT NULL,
	[cuscode] [nvarchar](20) NULL,
	[date] [smalldatetime] NULL,
	[value] [float] NULL,
	[cusname] [nvarchar](50) NULL,
	[paid] [float] NULL,
	[regcus] [smallint] NULL,
	[systemref] [nvarchar](30) NULL,
	[lock] [float] NULL,
	[paidby] [int] NULL,
	[user] [char](10) NULL,
	[jobsheet] [numeric](18, 0) NULL,
	[Remark] [nvarchar](100) NULL,
	[Type] [int] NULL
) ON [PRIMARY]
GO
/****** Object:  View [dbo].[FreeIssueQuery]    Script Date: 18/04/2026 15:05:22 ******/
SET ANSI_NULLS ON
GO
SET QUOTED_IDENTIFIER ON
GO
CREATE VIEW [dbo].[FreeIssueQuery]
AS
SELECT     TOP 100 PERCENT dbo.FreeIssue.no AS FreeIssue_no, dbo.FreeIssue.cuscode, dbo.FreeIssue.date, dbo.FreeIssue.value AS FreeIssue_value, 
                      dbo.FreeIssue.cusname, dbo.FreeIssue.regcus, dbo.FreeIssue.paid, dbo.FreeIssue.systemref, dbo.FreeIssueTra.no AS FreeIssuetra_no, 
                      dbo.FreeIssueTra.code AS FreeIssuetra_code, dbo.FreeIssueTra.description, dbo.FreeIssueTra.SellingRate, dbo.FreeIssueTra.discount AS FreeIssuetra_discount, 
                      dbo.FreeIssueTra.qty, dbo.FreeIssueTra.value AS FreeIssuetra_value, dbo.FreeIssueTra.type, dbo.FreeIssueTra.grnRate, 
                      dbo.STOCKMASTER.description AS STOCKMASTER_description, dbo.STOCKMASTER.type AS STOCKMASTER_type, dbo.customer.code, dbo.customer.name, 
                      dbo.customer.address, dbo.customer.telephone, dbo.customer.telephone1, dbo.customer.brand, dbo.customer.model, dbo.customer.vehicleno, 
                      dbo.customer.engineno, dbo.customer.chessisno, dbo.customer.datepurchased, dbo.customer.discount, dbo.customer.lastentry, dbo.customer.dueamount, 
                      dbo.customer.creditlimit, dbo.customer.cusgtn, dbo.customer.BadDetor, dbo.customer.Route, dbo.customer.ID, dbo.customer.CreditPeriod, dbo.customer.Category, 
                      dbo.STOCKMASTER.catagory, CAST('FIS' + LTRIM(STR(dbo.FreeIssue.no)) AS VARCHAR(20)) AS reference, dbo.FreeIssueTra.id AS sysid, dbo.FreeIssueTra.lock, 
                      dbo.FreeIssue.lock AS lock1, dbo.FreeIssueTra.couponNo, dbo.FreeIssueTra.[return], dbo.FreeIssue.[user], dbo.FreeIssue.paidby, dbo.FreeIssueTra.discount1, 
                      dbo.STOCKMASTER.supcode, dbo.FreeIssueTra.trdate, dbo.FreeIssueTra.ClaimRef, dbo.FreeIssueTra.ClaimQty, dbo.FreeIssue.jobsheet, dbo.FreeIssue.Remark, 
                      dbo.FreeIssue.Type AS freeType
FROM         dbo.customer RIGHT OUTER JOIN
                      dbo.FreeIssue LEFT OUTER JOIN
                      dbo.FreeIssueTra ON dbo.FreeIssue.no = dbo.FreeIssueTra.no LEFT OUTER JOIN
                      dbo.STOCKMASTER ON dbo.FreeIssueTra.code = dbo.STOCKMASTER.code ON dbo.customer.code = dbo.FreeIssue.cuscode
ORDER BY FreeIssue_NO
GO
/****** Object:  Table [dbo].[JobTrans]    Script Date: 18/04/2026 15:05:22 ******/
SET ANSI_NULLS ON
GO
SET QUOTED_IDENTIFIER ON
GO
CREATE TABLE [dbo].[JobTrans](
	[JobNo] [numeric](18, 0) NOT NULL,
	[Code] [nchar](25) NOT NULL,
	[EmplNo] [nchar](10) NOT NULL,
	[Status] [int] NOT NULL,
	[StatusDate] [smalldatetime] NOT NULL,
	[Id] [numeric](18, 0) IDENTITY(1,1) NOT NULL
) ON [PRIMARY]
GO
/****** Object:  Table [dbo].[JobHeader]    Script Date: 18/04/2026 15:05:22 ******/
SET ANSI_NULLS ON
GO
SET QUOTED_IDENTIFIER ON
GO
CREATE TABLE [dbo].[JobHeader](
	[JobNo] [numeric](18, 0) IDENTITY(1,1) NOT NULL,
	[Date] [smalldatetime] NOT NULL,
	[Name] [nchar](25) NOT NULL,
	[Address] [nchar](50) NOT NULL,
	[Telephone] [nchar](33) NOT NULL,
	[Completed] [int] NOT NULL,
	[CusCode] [nchar](10) NOT NULL
) ON [PRIMARY]
GO
/****** Object:  View [dbo].[vwJob]    Script Date: 18/04/2026 15:05:22 ******/
SET ANSI_NULLS ON
GO
SET QUOTED_IDENTIFIER ON
GO
CREATE VIEW [dbo].[vwJob]
AS
SELECT     dbo.JobHeader.JobNo, dbo.JobHeader.Name, dbo.JobHeader.Address, dbo.JobHeader.Telephone, dbo.JobTrans.Code, dbo.JobTrans.EmplNo, dbo.JobTrans.Status, 
                      dbo.JobHeader.Date, dbo.JobHeader.Completed, dbo.STOCKMASTER.description, dbo.JobTrans.StatusDate
FROM         dbo.STOCKMASTER RIGHT OUTER JOIN
                      dbo.JobTrans ON dbo.STOCKMASTER.code = dbo.JobTrans.Code RIGHT OUTER JOIN
                      dbo.JobHeader ON dbo.JobTrans.JobNo = dbo.JobHeader.JobNo
GO
/****** Object:  View [dbo].[VwInvLocation]    Script Date: 18/04/2026 15:05:22 ******/
SET ANSI_NULLS ON
GO
SET QUOTED_IDENTIFIER ON
GO
CREATE VIEW [dbo].[VwInvLocation]
AS
SELECT     dbo.invoice.[no], dbo.invoice.cuscode, dbo.customer.name, dbo.invoice.[date], dbo.invtra.code, dbo.STOCKMASTER.description, dbo.invtra.qty, 
                      dbo.invoice.cusname, dbo.STOCKMASTER.location, dbo.invtra.[return], dbo.invtra.[no] AS InvTra
FROM         dbo.STOCKMASTER RIGHT OUTER JOIN
                      dbo.invtra ON dbo.STOCKMASTER.code = dbo.invtra.code RIGHT OUTER JOIN
                      dbo.invoice LEFT OUTER JOIN
                      dbo.customer ON dbo.invoice.cuscode = dbo.customer.code ON dbo.invtra.[no] = dbo.invoice.[no]
GO
/****** Object:  View [dbo].[vwBankDeposit]    Script Date: 18/04/2026 15:05:22 ******/
SET ANSI_NULLS ON
GO
SET QUOTED_IDENTIFIER ON
GO
CREATE VIEW [dbo].[vwBankDeposit]
AS
SELECT     dbo.BankDeposit.BankCode, dbo.Bank.description, dbo.BankDeposit.Date, dbo.BankDeposit.ChequeNo, dbo.BankDeposit.Amount, dbo.BankDeposit.TYPE, 
                      dbo.Bank.Balance, dbo.BankDeposit.CheqBankAcount, dbo.BankDeposit.RealizedOn
FROM         dbo.Bank RIGHT OUTER JOIN
                      dbo.BankDeposit ON dbo.Bank.code = dbo.BankDeposit.BankCode
WHERE     (dbo.BankDeposit.TYPE < 2)
GO
/****** Object:  Table [dbo].[ItemSupplier]    Script Date: 18/04/2026 15:05:22 ******/
SET ANSI_NULLS ON
GO
SET QUOTED_IDENTIFIER ON
GO
CREATE TABLE [dbo].[ItemSupplier](
	[Code] [nchar](50) NOT NULL,
	[SuppCode] [nchar](10) NOT NULL,
 CONSTRAINT [PK_ItemSupplier] PRIMARY KEY CLUSTERED 
(
	[Code] ASC,
	[SuppCode] ASC
)WITH (PAD_INDEX = OFF, STATISTICS_NORECOMPUTE = OFF, IGNORE_DUP_KEY = OFF, ALLOW_ROW_LOCKS = ON, ALLOW_PAGE_LOCKS = ON, OPTIMIZE_FOR_SEQUENTIAL_KEY = OFF) ON [PRIMARY]
) ON [PRIMARY]
GO
/****** Object:  View [dbo].[vwDataForPo1]    Script Date: 18/04/2026 15:05:22 ******/
SET ANSI_NULLS ON
GO
SET QUOTED_IDENTIFIER ON
GO
CREATE VIEW [dbo].[vwDataForPo1]
AS
SELECT     TOP 100 PERCENT ISNULL(dbo.invoice.no, 0) AS NO, ISNULL(dbo.invoice.date, N'1900/1/1') AS DATE, ISNULL(dbo.invtra.code, dbo.STOCKMASTER.code) AS CODE, 
                      dbo.STOCKMASTER.description, ISNULL(dbo.invtra.qty, 0) AS QTY, dbo.STOCKMASTER.type, '0' AS OderQty, 
                      dbo.STOCKMASTER.quantity + dbo.STOCKMASTER.loc1qty + dbo.STOCKMASTER.loc2qty + dbo.STOCKMASTER.loc3qty AS Quantity, dbo.STOCKMASTER.location, 
                      dbo.STOCKMASTER.selling, dbo.ItemSupplier.SuppCode AS supcode, dbo.STOCKMASTER.suppcode, dbo.STOCKMASTER.ProductGroup, dbo.STOCKMASTER.Stk0PO, 
                      dbo.STOCKMASTER.reorder, dbo.STOCKMASTER.MaxQty, dbo.STOCKMASTER.ReOrderQty, dbo.STOCKMASTER.Remark
FROM         dbo.invoice INNER JOIN
                      dbo.invtra ON dbo.invoice.no = dbo.invtra.no FULL OUTER JOIN
                      dbo.ItemSupplier LEFT OUTER JOIN
                      dbo.STOCKMASTER ON dbo.ItemSupplier.Code = dbo.STOCKMASTER.code ON dbo.invtra.code = dbo.STOCKMASTER.code
WHERE     (dbo.invtra.no IS NOT NULL) OR
                      (dbo.STOCKMASTER.Stk0PO = 1)
ORDER BY dbo.invoice.no
GO
/****** Object:  View [dbo].[vwItemSupplier]    Script Date: 18/04/2026 15:05:22 ******/
SET ANSI_NULLS ON
GO
SET QUOTED_IDENTIFIER ON
GO
CREATE VIEW [dbo].[vwItemSupplier]
AS
SELECT     dbo.ItemSupplier.Code, dbo.STOCKMASTER.description AS ITEM, dbo.suplier.name AS SUPPLIER, dbo.ItemSupplier.SuppCode AS [SUP. CODE]
FROM         dbo.ItemSupplier LEFT OUTER JOIN
                      dbo.suplier ON dbo.ItemSupplier.SuppCode = dbo.suplier.code LEFT OUTER JOIN
                      dbo.STOCKMASTER ON dbo.ItemSupplier.Code = dbo.STOCKMASTER.code
WHERE     (dbo.suplier.name IS NOT NULL)
GO
/****** Object:  View [dbo].[vwJobGroupSummary]    Script Date: 18/04/2026 15:05:22 ******/
SET ANSI_NULLS ON
GO
SET QUOTED_IDENTIFIER ON
GO
CREATE VIEW [dbo].[vwJobGroupSummary]
AS
SELECT     JG, DESCRPTION
FROM         dbo.JobGroups
GROUP BY JG, DESCRPTION
GO
/****** Object:  View [dbo].[InvoiceQuery]    Script Date: 18/04/2026 15:05:22 ******/
SET ANSI_NULLS ON
GO
SET QUOTED_IDENTIFIER ON
GO
CREATE VIEW [dbo].[InvoiceQuery]
AS
SELECT     TOP 100 PERCENT dbo.invoice.[no] AS invoice_no, dbo.invoice.cuscode, dbo.invoice.[date], dbo.invoice.meter, dbo.invoice.jobdone, 
                      dbo.invoice.[value] AS invoice_value, dbo.invoice.cusname, dbo.invoice.regcus, dbo.invoice.paid, dbo.invoice.systemref, dbo.invtra.[no] AS invtra_no, 
                      dbo.invtra.code AS invtra_code, dbo.invtra.description, dbo.invtra.SellingRate, dbo.invtra.discount AS invtra_discount, dbo.invtra.qty, 
                      dbo.invtra.[value] AS invtra_value, dbo.invtra.type, dbo.customer.code, dbo.customer.name, dbo.customer.address, dbo.customer.telephone, 
                      dbo.customer.telephone1, dbo.Brand.description AS Brand, dbo.Model.description AS Model, dbo.customer.vehicleno, dbo.customer.engineno, 
                      dbo.customer.chessisno, dbo.customer.datepurchased, dbo.customer.discount, dbo.customer.lastentry, dbo.customer.dueamount, dbo.customer.creditlimit, 
                      dbo.customer.cusgtn, dbo.invtra.grnRate, dbo.STOCKMASTER.description AS STOCKMASTER_description, dbo.STOCKMASTER.type AS STOCKMASTER_type, 
                      dbo.invoice.jobsheet, dbo.STOCKMASTER.catagory, CAST('INV' + LTRIM(STR(dbo.invoice.[no])) AS VARCHAR(20)) AS reference, dbo.invtra.id AS sysid, dbo.invtra.lock, 
                      dbo.invoice.lock AS lock1, dbo.invtra.couponNo, dbo.invtra.[return], dbo.invoice.[user], dbo.invoice.paidby, dbo.invtra.discount1, dbo.STOCKMASTER.supcode, 
                      dbo.invtra.trdate, dbo.invoice.SetDiscount, workers_1.description AS Worker, dbo.suplier.name AS SupName, dbo.STOCKMASTER.ItmType, 
                      dbo.customer.Category AS CusCate, dbo.invoice.Remark, dbo.invtra.discount2Type, dbo.invoice.InvType, dbo.invoice.Computer, dbo.invoice.CashRec, 
                      dbo.STOCKMASTER.NameSinhala, '0' AS Tmp, dbo.STOCKMASTER.Note, dbo.STOCKMASTER.location, dbo.catagory.description AS CatDesc, 
                      dbo.invtra.Rate AS OrgSelRate, dbo.CusCategory.Description AS CusCatDesc, dbo.STOCKMASTER.MasterPack, dbo.invtra.cusWaranty, dbo.customer.BadDetor, 
                      workers_1.description AS Worker1Name, dbo.invoice.PrintCopy, dbo.invtra.EntryType, dbo.invtra.GroupCode, dbo.vwJobGroupSummary.DESCRPTION AS JGDesc, 
                      dbo.invtra.Worker AS Worker1, workers_2.description AS Wor1Name, dbo.invtra.Worker1 AS Worker2, workers_3.description AS Wor2Name, 
                      dbo.invtra.Worker2 AS Worker3, workers_4.description AS Wor3Name, dbo.invtra.WorkerAmt, dbo.invtra.WorkerAmt1, dbo.invtra.WorkerAmt2, dbo.invtra.BOXNO, 
                      dbo.invtra.MACHINENO, dbo.invtra.RONO, dbo.invtra.TANKNO, dbo.invoice.jobdone1, dbo.invoice.MasterPO, dbo.invoice.CusPO, dbo.invtra.Completed, 
                      dbo.customer.Target, '*' AS InvTypeCode, dbo.customer.VATNo, dbo.STOCKMASTER.Subcatagory
FROM         dbo.vwJobGroupSummary RIGHT OUTER JOIN
                      dbo.workers workers_3 RIGHT OUTER JOIN
                      dbo.workers workers_4 RIGHT OUTER JOIN
                      dbo.invtra ON workers_4.code = dbo.invtra.Worker2 ON workers_3.code = dbo.invtra.Worker1 ON 
                      dbo.vwJobGroupSummary.JG = dbo.invtra.GroupCode LEFT OUTER JOIN
                      dbo.workers workers_2 ON dbo.invtra.Worker = workers_2.code RIGHT OUTER JOIN
                      dbo.invoice LEFT OUTER JOIN
                      dbo.workers workers_1 ON dbo.invoice.jobdone = workers_1.code ON dbo.invtra.[no] = dbo.invoice.[no] LEFT OUTER JOIN
                      dbo.suplier RIGHT OUTER JOIN
                      dbo.STOCKMASTER LEFT OUTER JOIN
                      dbo.catagory ON dbo.STOCKMASTER.catagory = dbo.catagory.code ON dbo.suplier.code = dbo.STOCKMASTER.supcode ON 
                      dbo.invtra.code = dbo.STOCKMASTER.code LEFT OUTER JOIN
                      dbo.Model RIGHT OUTER JOIN
                      dbo.CusCategory RIGHT OUTER JOIN
                      dbo.customer ON dbo.CusCategory.Code = dbo.customer.Category ON dbo.Model.code = dbo.customer.model ON 
                      dbo.invoice.cuscode = dbo.customer.code LEFT OUTER JOIN
                      dbo.Brand ON dbo.customer.brand = dbo.Brand.code
ORDER BY INVOICE_NO
GO
/****** Object:  Table [dbo].[gtntra]    Script Date: 18/04/2026 15:05:22 ******/
SET ANSI_NULLS ON
GO
SET QUOTED_IDENTIFIER ON
GO
CREATE TABLE [dbo].[gtntra](
	[no] [numeric](10, 0) NULL,
	[code] [nvarchar](25) NULL,
	[description] [nvarchar](75) NULL,
	[SellingRate] [float] NULL,
	[discount] [float] NULL,
	[discount1] [float] NULL,
	[qty] [float] NULL,
	[value] [float] NULL,
	[type] [smallint] NULL,
	[grnRate] [float] NULL,
	[return] [float] NULL,
	[id] [numeric](10, 0) IDENTITY(1,1) NOT NULL,
	[lock] [float] NULL,
	[couponNo] [float] NULL,
	[trdate] [smalldatetime] NULL
) ON [PRIMARY]
GO
/****** Object:  Index [IX_gtntra]    Script Date: 18/04/2026 15:05:22 ******/
CREATE CLUSTERED INDEX [IX_gtntra] ON [dbo].[gtntra]
(
	[no] ASC
)WITH (PAD_INDEX = OFF, STATISTICS_NORECOMPUTE = OFF, SORT_IN_TEMPDB = OFF, DROP_EXISTING = OFF, ONLINE = OFF, ALLOW_ROW_LOCKS = ON, ALLOW_PAGE_LOCKS = ON, OPTIMIZE_FOR_SEQUENTIAL_KEY = OFF) ON [PRIMARY]
GO
/****** Object:  Table [dbo].[gtn]    Script Date: 18/04/2026 15:05:22 ******/
SET ANSI_NULLS ON
GO
SET QUOTED_IDENTIFIER ON
GO
CREATE TABLE [dbo].[gtn](
	[no] [numeric](10, 0) IDENTITY(1,1) NOT NULL,
	[cuscode] [nvarchar](20) NULL,
	[date] [smalldatetime] NULL,
	[value] [float] NULL,
	[cusname] [nvarchar](50) NULL,
	[paid] [float] NULL,
	[regcus] [smallint] NULL,
	[systemref] [nvarchar](30) NULL,
	[lock] [float] NULL,
	[paidby] [int] NULL,
	[user] [char](10) NULL
) ON [PRIMARY]
GO
/****** Object:  Index [IX_gtn]    Script Date: 18/04/2026 15:05:22 ******/
CREATE CLUSTERED INDEX [IX_gtn] ON [dbo].[gtn]
(
	[no] ASC
)WITH (PAD_INDEX = OFF, STATISTICS_NORECOMPUTE = OFF, SORT_IN_TEMPDB = OFF, DROP_EXISTING = OFF, ONLINE = OFF, ALLOW_ROW_LOCKS = ON, ALLOW_PAGE_LOCKS = ON, OPTIMIZE_FOR_SEQUENTIAL_KEY = OFF) ON [PRIMARY]
GO
/****** Object:  View [dbo].[gtnQuery]    Script Date: 18/04/2026 15:05:22 ******/
SET ANSI_NULLS ON
GO
SET QUOTED_IDENTIFIER ON
GO
CREATE VIEW [dbo].[gtnQuery]
AS
SELECT     TOP 100 PERCENT dbo.gtn.[no] AS gtn_no, dbo.gtn.cuscode AS cuscode, dbo.gtn.[date] AS date, dbo.gtn.[value] AS gtn_value, dbo.gtn.cusname AS cusname, 
                      dbo.gtn.regcus AS regcus, dbo.gtn.paid AS paid, dbo.gtn.systemref AS systemref, dbo.gtntra.[no] AS gtntra_no, dbo.gtntra.code AS gtntra_code, 
                      dbo.gtntra.description AS description, dbo.gtntra.SellingRate AS SellingRate, dbo.gtntra.discount AS gtntra_discount, dbo.gtntra.qty AS qty, 
                      dbo.gtntra.[value] AS gtntra_value, dbo.gtntra.type AS type, dbo.gtntra.grnRate AS grnRate, dbo.STOCKMASTER.description AS STOCKMASTER_description, 
                      dbo.STOCKMASTER.type AS STOCKMASTER_type, dbo.customer.*, dbo.STOCKMASTER.catagory AS catagory, 'GTN' + LTRIM(STR(dbo.gtn.[no])) AS reference, 
                      dbo.gtntra.id AS sysid, dbo.gtntra.lock AS lock, dbo.gtn.lock AS lock1, dbo.gtntra.couponNo AS couponNo, dbo.gtntra.[return] AS [return], dbo.gtn.[user] AS [user], 
                      dbo.gtn.paidby AS paidby, dbo.gtntra.discount1 AS discount1, dbo.STOCKMASTER.supcode AS supcode, dbo.gtntra.trdate AS trdate
FROM         dbo.customer RIGHT OUTER JOIN
                      dbo.gtn LEFT OUTER JOIN
                      dbo.gtntra ON dbo.gtn.[no] = dbo.gtntra.[no] LEFT OUTER JOIN
                      dbo.STOCKMASTER ON dbo.gtntra.code = dbo.STOCKMASTER.code ON dbo.customer.code = dbo.gtn.cuscode
ORDER BY gtn_NO
GO
/****** Object:  Table [dbo].[NonMoving]    Script Date: 18/04/2026 15:05:22 ******/
SET ANSI_NULLS ON
GO
SET QUOTED_IDENTIFIER ON
GO
CREATE TABLE [dbo].[NonMoving](
	[Code] [nvarchar](25) NULL,
	[Qty] [float] NULL,
	[Value] [float] NULL,
	[doc] [char](4) NULL
) ON [PRIMARY]
GO
/****** Object:  View [dbo].[vwNonMoving]    Script Date: 18/04/2026 15:05:22 ******/
SET ANSI_NULLS ON
GO
SET QUOTED_IDENTIFIER ON
GO
CREATE VIEW [dbo].[vwNonMoving]
AS
SELECT     dbo.NonMoving.doc, dbo.NonMoving.Code, dbo.STOCKMASTER.description, dbo.NonMoving.Qty, dbo.NonMoving.[Value], dbo.STOCKMASTER.catagory
FROM         dbo.STOCKMASTER RIGHT OUTER JOIN
                      dbo.NonMoving ON dbo.STOCKMASTER.code = dbo.NonMoving.Code
WHERE     (dbo.STOCKMASTER.quantity > 0)
GO
/****** Object:  View [dbo].[vwJobAllocation]    Script Date: 18/04/2026 15:05:22 ******/
SET ANSI_NULLS ON
GO
SET QUOTED_IDENTIFIER ON
GO
CREATE VIEW [dbo].[vwJobAllocation]
AS
SELECT     dbo.JobHeader.JobNo, dbo.JobHeader.Date, dbo.JobHeader.Name, dbo.JobHeader.Address, dbo.JobHeader.Telephone, dbo.JobHeader.Completed, 
                      dbo.JobTrans.Code, dbo.STOCKMASTER.description AS itmDesc, dbo.JobTrans.EmplNo, ISNULL(dbo.workers.description, 'N/A') AS wrkName, dbo.JobTrans.Status, 
                      dbo.JobTrans.StatusDate, dbo.JobTrans.Id
FROM         dbo.workers RIGHT OUTER JOIN
                      dbo.JobTrans ON dbo.workers.code = dbo.JobTrans.EmplNo LEFT OUTER JOIN
                      dbo.STOCKMASTER ON dbo.JobTrans.Code = dbo.STOCKMASTER.code RIGHT OUTER JOIN
                      dbo.JobHeader ON dbo.JobTrans.JobNo = dbo.JobHeader.JobNo
GO
/****** Object:  Table [dbo].[PaymentTypeGroup]    Script Date: 18/04/2026 15:05:22 ******/
SET ANSI_NULLS ON
GO
SET QUOTED_IDENTIFIER ON
GO
CREATE TABLE [dbo].[PaymentTypeGroup](
	[Code] [nvarchar](25) NOT NULL,
	[Description] [nvarchar](50) NOT NULL,
	[ID] [numeric](18, 0) IDENTITY(1,1) NOT NULL
) ON [PRIMARY]
GO
/****** Object:  Table [dbo].[paymentstype]    Script Date: 18/04/2026 15:05:22 ******/
SET ANSI_NULLS ON
GO
SET QUOTED_IDENTIFIER ON
GO
CREATE TABLE [dbo].[paymentstype](
	[code] [nvarchar](10) NULL,
	[description] [nvarchar](50) NULL,
	[ID] [numeric](18, 0) IDENTITY(1,1) NOT NULL,
	[Group] [nvarchar](10) NOT NULL
) ON [PRIMARY]
GO
SET ANSI_PADDING ON
GO
/****** Object:  Index [IX_paymentstype]    Script Date: 18/04/2026 15:05:22 ******/
CREATE CLUSTERED INDEX [IX_paymentstype] ON [dbo].[paymentstype]
(
	[code] ASC
)WITH (PAD_INDEX = OFF, STATISTICS_NORECOMPUTE = OFF, SORT_IN_TEMPDB = OFF, DROP_EXISTING = OFF, ONLINE = OFF, ALLOW_ROW_LOCKS = ON, ALLOW_PAGE_LOCKS = ON, OPTIMIZE_FOR_SEQUENTIAL_KEY = OFF) ON [PRIMARY]
GO
/****** Object:  View [dbo].[vwPaymentWOGRN]    Script Date: 18/04/2026 15:05:22 ******/
SET ANSI_NULLS ON
GO
SET QUOTED_IDENTIFIER ON
GO
CREATE VIEW [dbo].[vwPaymentWOGRN]
AS
SELECT     dbo.cashhandle.type1, dbo.cashhandle.doc, dbo.cashhandle.date, dbo.cashhandle.amount, dbo.paymentstype.description, dbo.paymentstype.code, 
                      dbo.paymentstype.[Group], dbo.PaymentTypeGroup.Description AS GroupDescription
FROM         dbo.PaymentTypeGroup RIGHT OUTER JOIN
                      dbo.paymentstype ON dbo.PaymentTypeGroup.Code = dbo.paymentstype.[Group] RIGHT OUTER JOIN
                      dbo.cashhandle ON dbo.paymentstype.code = dbo.cashhandle.ExpType
WHERE     (dbo.cashhandle.type1 = 1) AND (dbo.cashhandle.doc <> '[GRN]')
GO
/****** Object:  Table [dbo].[DamageTra]    Script Date: 18/04/2026 15:05:22 ******/
SET ANSI_NULLS ON
GO
SET QUOTED_IDENTIFIER ON
GO
CREATE TABLE [dbo].[DamageTra](
	[no] [numeric](18, 0) NULL,
	[code] [nvarchar](25) NULL,
	[Cost] [float] NULL,
	[qty] [float] NULL,
	[Reference] [char](30) NULL,
	[ClaimRef] [char](20) NULL,
	[ClaimQty] [float] NULL,
	[ClaimDate] [datetime] NULL,
	[CreditNote] [nchar](20) NULL,
	[CreditAmount] [float] NULL,
	[id] [numeric](10, 0) IDENTITY(1,1) NOT NULL
) ON [PRIMARY]
GO
/****** Object:  Table [dbo].[Damage]    Script Date: 18/04/2026 15:05:22 ******/
SET ANSI_NULLS ON
GO
SET QUOTED_IDENTIFIER ON
GO
CREATE TABLE [dbo].[Damage](
	[no] [numeric](18, 0) IDENTITY(1,1) NOT NULL,
	[Supcode] [nvarchar](20) NULL,
	[date] [smalldatetime] NULL,
	[user] [char](10) NULL,
	[time] [char](11) NULL,
	[Remark] [nvarchar](100) NULL,
	[Type] [int] NULL
) ON [PRIMARY]
GO
/****** Object:  View [dbo].[VwDamage]    Script Date: 18/04/2026 15:05:22 ******/
SET ANSI_NULLS ON
GO
SET QUOTED_IDENTIFIER ON
GO
CREATE VIEW [dbo].[VwDamage]
AS
SELECT     dbo.Damage.[no], dbo.Damage.Supcode, dbo.suplier.name, dbo.Damage.[date], dbo.DamageTra.code, dbo.STOCKMASTER.description, dbo.DamageTra.Cost, 
                      dbo.DamageTra.qty, dbo.DamageTra.Reference, dbo.DamageTra.ClaimRef, dbo.DamageTra.ClaimQty, dbo.DamageTra.id, dbo.Damage.Remark
FROM         dbo.Damage RIGHT OUTER JOIN
                      dbo.DamageTra ON dbo.Damage.[no] = dbo.DamageTra.[no] LEFT OUTER JOIN
                      dbo.suplier ON dbo.Damage.Supcode = dbo.suplier.code LEFT OUTER JOIN
                      dbo.STOCKMASTER ON dbo.DamageTra.code = dbo.STOCKMASTER.code
GO
/****** Object:  View [dbo].[DamageQuery]    Script Date: 18/04/2026 15:05:22 ******/
SET ANSI_NULLS ON
GO
SET QUOTED_IDENTIFIER ON
GO
CREATE VIEW [dbo].[DamageQuery]
AS
SELECT     dbo.Damage.no, dbo.Damage.Supcode, dbo.suplier.name, dbo.Damage.date, dbo.DamageTra.code, dbo.STOCKMASTER.description, dbo.DamageTra.Cost, 
                      dbo.DamageTra.qty, dbo.DamageTra.Reference, dbo.DamageTra.ClaimRef, dbo.DamageTra.ClaimQty, dbo.DamageTra.ClaimDate, dbo.DamageTra.id AS SysId, 
                      CAST('DAM' + LTRIM(STR(dbo.Damage.no)) AS VARCHAR(20)) AS Reference1, dbo.Damage.Remark, dbo.DamageTra.CreditNote, dbo.DamageTra.CreditAmount
FROM         dbo.STOCKMASTER RIGHT OUTER JOIN
                      dbo.DamageTra ON dbo.STOCKMASTER.code = dbo.DamageTra.code RIGHT OUTER JOIN
                      dbo.suplier RIGHT OUTER JOIN
                      dbo.Damage ON dbo.suplier.code = dbo.Damage.Supcode ON dbo.DamageTra.no = dbo.Damage.no
GO
/****** Object:  Table [dbo].[invtraTmp]    Script Date: 18/04/2026 15:05:22 ******/
SET ANSI_NULLS ON
GO
SET QUOTED_IDENTIFIER ON
GO
CREATE TABLE [dbo].[invtraTmp](
	[no] [numeric](10, 0) NULL,
	[code] [nvarchar](25) NULL,
	[description] [nvarchar](100) NULL,
	[SellingRate] [float] NULL,
	[discount] [float] NULL,
	[discount1] [float] NULL,
	[discount2Type] [int] NULL,
	[qty] [float] NULL,
	[value] [float] NULL,
	[type] [smallint] NULL,
	[grnRate] [float] NULL,
	[return] [float] NULL,
	[id] [numeric](10, 0) IDENTITY(1,1) NOT NULL,
	[lock] [float] NULL,
	[couponNo] [char](25) NULL,
	[trdate] [smalldatetime] NULL,
	[Rate] [float] NULL,
	[cusWaranty] [float] NULL,
	[Worker] [char](10) NOT NULL,
	[Worker1] [char](10) NULL,
	[Worker2] [char](10) NULL,
	[WorkerAmt] [numeric](18, 0) NULL,
	[WorkerAmt1] [numeric](18, 0) NULL,
	[WorkerAmt2] [numeric](18, 0) NULL,
	[EntryType] [int] NOT NULL,
	[GroupCode] [nchar](10) NOT NULL,
	[BOXNO] [nvarchar](25) NULL,
	[RONO] [nvarchar](25) NULL,
	[MACHINENO] [nvarchar](25) NULL,
	[TANKNO] [nvarchar](25) NULL
) ON [PRIMARY]
GO
/****** Object:  Table [dbo].[invoiceTmp]    Script Date: 18/04/2026 15:05:22 ******/
SET ANSI_NULLS ON
GO
SET QUOTED_IDENTIFIER ON
GO
CREATE TABLE [dbo].[invoiceTmp](
	[no] [numeric](10, 0) IDENTITY(1,1) NOT NULL,
	[cuscode] [nvarchar](20) NULL,
	[date] [smalldatetime] NULL,
	[meter] [float] NULL,
	[jobdone] [nvarchar](10) NULL,
	[jobdone1] [nvarchar](10) NULL,
	[value] [float] NULL,
	[DiscountTotalBill] [float] NULL,
	[cusname] [nvarchar](50) NULL,
	[regcus] [int] NULL,
	[paid] [float] NULL,
	[systemref] [nvarchar](30) NULL,
	[jobsheet] [numeric](18, 0) NULL,
	[lock] [float] NULL,
	[paidby] [int] NULL,
	[user] [char](10) NULL,
	[Remark] [nvarchar](200) NULL,
	[SetDiscount] [float] NULL,
	[InvType] [int] NULL,
	[Computer] [nchar](50) NULL,
	[CashRec] [float] NULL,
	[PrintCopy] [int] NOT NULL,
	[MasterPO] [char](20) NULL,
	[CusPO] [char](20) NULL,
	[InvMode] [int] NOT NULL
) ON [PRIMARY]
GO
/****** Object:  View [dbo].[invoiceTmpQuery]    Script Date: 18/04/2026 15:05:22 ******/
SET ANSI_NULLS ON
GO
SET QUOTED_IDENTIFIER ON
GO
CREATE VIEW [dbo].[invoiceTmpQuery]
AS
SELECT     TOP 100 PERCENT invoice.no AS invoice_no, invoice.cuscode, invoice.date, invoice.meter, invoice.jobdone, invoice.value AS invoice_value, invoice.cusname, 
                      invoice.regcus, invoice.paid, invoice.systemref, invtra.no AS invtra_no, invtra.code AS invtra_code, invtra.description, invtra.SellingRate, 
                      invtra.discount AS invtra_discount, invtra.qty, invtra.value AS invtra_value, invtra.type, dbo.customer.code, dbo.customer.name, dbo.customer.address, 
                      dbo.customer.telephone, dbo.customer.telephone1, dbo.Brand.description AS Brand, dbo.Model.description AS Model, dbo.customer.vehicleno, 
                      dbo.customer.engineno, dbo.customer.chessisno, dbo.customer.datepurchased, dbo.customer.discount, dbo.customer.lastentry, dbo.customer.dueamount, 
                      dbo.customer.creditlimit, dbo.customer.cusgtn, invtra.grnRate, dbo.STOCKMASTER.description AS STOCKMASTER_description, 
                      dbo.STOCKMASTER.type AS STOCKMASTER_type, invoice.jobsheet, dbo.STOCKMASTER.catagory, CAST('INV' + LTRIM(STR(invoice.no)) AS VARCHAR(20)) 
                      AS reference, invtra.id AS sysid, invtra.lock, invoice.lock AS lock1, invtra.couponNo, ISNULL(invtra.[return], 0) AS [return], invoice.[user], invoice.paidby, 
                      invtra.discount1, dbo.STOCKMASTER.supcode, invtra.trdate, invoice.SetDiscount, dbo.workers.description AS Worker, dbo.suplier.name AS SupName, 
                      dbo.STOCKMASTER.ItmType, dbo.customer.Category AS CusCate, invoice.Remark, invtra.discount2Type, invoice.InvType, invoice.Computer, '1' AS Tmp, 
                      invtra.Rate AS OrgSelRate, dbo.CusCategory.Description AS CusCatDesc, dbo.STOCKMASTER.MasterPack, invtra.cusWaranty, invoice.PrintCopy, invoice.CashRec, 
                      dbo.vwJobGroupSummary.DESCRPTION AS JGDesc, invtra.EntryType, invtra.GroupCode, invtra.BOXNO, invtra.RONO, invtra.MACHINENO, invtra.TANKNO, 
                      invoice.jobdone1, invoice.MasterPO, dbo.STOCKMASTER.NameSinhala, '**' AS InvTypeCode, dbo.STOCKMASTER.location
FROM         dbo.Brand RIGHT OUTER JOIN
                      dbo.STOCKMASTER LEFT OUTER JOIN
                      dbo.suplier ON dbo.STOCKMASTER.supcode = dbo.suplier.code RIGHT OUTER JOIN
                      dbo.vwJobGroupSummary RIGHT OUTER JOIN
                      dbo.invtraTmp AS invtra ON dbo.vwJobGroupSummary.JG = invtra.GroupCode RIGHT OUTER JOIN
                      dbo.invoiceTmp AS invoice LEFT OUTER JOIN
                      dbo.workers ON invoice.jobdone = dbo.workers.code ON invtra.no = invoice.no ON dbo.STOCKMASTER.code = invtra.code LEFT OUTER JOIN
                      dbo.Model RIGHT OUTER JOIN
                      dbo.customer ON dbo.Model.code = dbo.customer.model ON invoice.cuscode = dbo.customer.code ON dbo.Brand.code = dbo.customer.brand LEFT OUTER JOIN
                      dbo.CusCategory ON dbo.customer.Category = dbo.CusCategory.Code
ORDER BY INVOICE_NO
GO
/****** Object:  View [dbo].[VwInvLocationTmp]    Script Date: 18/04/2026 15:05:22 ******/
SET ANSI_NULLS ON
GO
SET QUOTED_IDENTIFIER ON
GO
CREATE VIEW [dbo].[VwInvLocationTmp]
AS
SELECT     invoice.[no], invoice.cuscode, dbo.customer.name, invoice.[date], invtra.code, dbo.STOCKMASTER.description, invtra.qty, invoice.cusname, 
                      dbo.STOCKMASTER.location, invtra.[return], invtra.[no] AS InvTra
FROM         dbo.STOCKMASTER RIGHT OUTER JOIN
                      dbo.invtraTmp invtra ON dbo.STOCKMASTER.code = invtra.code RIGHT OUTER JOIN
                      dbo.invoiceTmp invoice LEFT OUTER JOIN
                      dbo.customer ON invoice.cuscode = dbo.customer.code ON invtra.[no] = invoice.[no]
GO
/****** Object:  View [dbo].[Vw_InvTraTmp]    Script Date: 18/04/2026 15:05:22 ******/
SET ANSI_NULLS ON
GO
SET QUOTED_IDENTIFIER ON
GO
CREATE VIEW [dbo].[Vw_InvTraTmp]
AS
SELECT     invtra.no, invtra.code, invtra.description, invtra.SellingRate, invtra.qty, invtra.discount, invtra.value, invtra.type, invtra.grnRate, invtra.[return], invtra.id, invtra.lock, 
                      dbo.STOCKMASTER.ItmType, invtra.Rate AS OrgSelRate, invtra.cusWaranty, invtra.EntryType, invtra.GroupCode, invtra.BOXNO, invtra.RONO, invtra.MACHINENO, 
                      invtra.TANKNO, invtra.couponNo
FROM         dbo.invtraTmp AS invtra LEFT OUTER JOIN
                      dbo.STOCKMASTER ON invtra.code = dbo.STOCKMASTER.code
GO
/****** Object:  View [dbo].[vwCusPOOpen]    Script Date: 18/04/2026 15:05:22 ******/
SET ANSI_NULLS ON
GO
SET QUOTED_IDENTIFIER ON
GO
CREATE VIEW [dbo].[vwCusPOOpen]
AS
SELECT     dbo.POCusTra.MainPO, dbo.POCus.[date], dbo.POCusTra.CusPO
FROM         dbo.POCusTra LEFT OUTER JOIN
                      dbo.POCus ON dbo.POCusTra.MainPO = dbo.POCus.MainPO
GROUP BY dbo.POCusTra.MainPO, dbo.POCus.[date], dbo.POCusTra.CusPO
HAVING      (SUM(dbo.POCusTra.QtyIssued) = 0)
GO
/****** Object:  View [dbo].[VwDataforPo]    Script Date: 18/04/2026 15:05:22 ******/
SET ANSI_NULLS ON
GO
SET QUOTED_IDENTIFIER ON
GO
CREATE VIEW [dbo].[VwDataforPo]
AS
SELECT     ISNULL(RS1.[no], 0) AS [no], ISNULL(RS1.[date], N'1/1/1900') AS [date], ISNULL(RS1.code, dbo.STOCKMASTER.code) AS CODE, dbo.STOCKMASTER.description, 
                      ISNULL(RS1.qty, 0) AS qty, dbo.STOCKMASTER.suppcode, dbo.STOCKMASTER.type, '0' AS OderQty, 
                      dbo.STOCKMASTER.quantity + dbo.STOCKMASTER.loc1qty + dbo.STOCKMASTER.loc2qty + dbo.STOCKMASTER.loc3qty AS Quantity, dbo.STOCKMASTER.location, 
                      dbo.STOCKMASTER.selling, dbo.STOCKMASTER.supcode, dbo.STOCKMASTER.ProductGroup, dbo.STOCKMASTER.Stk0PO, dbo.STOCKMASTER.reorder, 
                      dbo.STOCKMASTER.MaxQty, dbo.STOCKMASTER.ReOrderQty, dbo.STOCKMASTER.Remark, dbo.STOCKMASTER.gencode, dbo.STOCKMASTER.catagory
FROM         (SELECT     dbo.invoice.no, dbo.invoice.date, dbo.invtra.code, dbo.invtra.qty
                       FROM          dbo.invoice LEFT OUTER JOIN
                                              dbo.invtra ON dbo.invoice.no = dbo.invtra.no
                       UNION
                       SELECT     dbo.invoiceTmp.no, dbo.invoiceTmp.date, dbo.invtraTmp.code, dbo.invtraTmp.qty
                       FROM         dbo.invoiceTmp LEFT OUTER JOIN
                                             dbo.invtraTmp ON dbo.invoiceTmp.no = dbo.invtraTmp.no) RS1 LEFT OUTER JOIN
                      dbo.STOCKMASTER ON RS1.code = dbo.STOCKMASTER.code
GO
/****** Object:  Table [dbo].[EmplJobAlloca]    Script Date: 18/04/2026 15:05:22 ******/
SET ANSI_NULLS ON
GO
SET QUOTED_IDENTIFIER ON
GO
CREATE TABLE [dbo].[EmplJobAlloca](
	[no] [numeric](10, 0) NULL,
	[code] [nvarchar](25) NULL,
	[description] [nvarchar](100) NULL,
	[SellingRate] [float] NULL,
	[discount] [float] NULL,
	[discount1] [float] NULL,
	[discount2Type] [int] NULL,
	[qty] [float] NULL,
	[value] [float] NULL,
	[type] [smallint] NULL,
	[grnRate] [float] NULL,
	[return] [float] NULL,
	[id] [numeric](10, 0) NOT NULL,
	[lock] [float] NULL,
	[couponNo] [char](25) NULL,
	[trdate] [smalldatetime] NULL,
	[Rate] [float] NULL,
	[cusWaranty] [float] NULL,
	[Worker] [char](10) NOT NULL,
	[WorkerAmt] [numeric](18, 0) NULL
) ON [PRIMARY]
GO
/****** Object:  View [dbo].[vwEmplJobAllocation]    Script Date: 18/04/2026 15:05:22 ******/
SET ANSI_NULLS ON
GO
SET QUOTED_IDENTIFIER ON
GO
CREATE VIEW [dbo].[vwEmplJobAllocation]
AS
SELECT     dbo.EmplJobAlloca.no, dbo.EmplJobAlloca.code, dbo.EmplJobAlloca.description, dbo.EmplJobAlloca.SellingRate, dbo.EmplJobAlloca.discount, 
                      dbo.EmplJobAlloca.discount1, dbo.EmplJobAlloca.discount2Type, dbo.EmplJobAlloca.qty, dbo.EmplJobAlloca.value, dbo.EmplJobAlloca.type, 
                      dbo.EmplJobAlloca.grnRate, dbo.EmplJobAlloca.[return], dbo.EmplJobAlloca.id, dbo.EmplJobAlloca.lock, dbo.EmplJobAlloca.couponNo, dbo.EmplJobAlloca.trdate, 
                      dbo.EmplJobAlloca.Rate, dbo.EmplJobAlloca.cusWaranty, ISNULL(dbo.EmplJobAlloca.Worker, 'N/A') AS Worker, dbo.EmplJobAlloca.WorkerAmt, 
                      dbo.workers.description AS WorkerName
FROM         dbo.EmplJobAlloca LEFT OUTER JOIN
                      dbo.workers ON dbo.EmplJobAlloca.Worker = dbo.workers.code
GO
/****** Object:  View [dbo].[vwCustomer]    Script Date: 18/04/2026 15:05:22 ******/
SET ANSI_NULLS ON
GO
SET QUOTED_IDENTIFIER ON
GO
CREATE VIEW [dbo].[vwCustomer]
AS
SELECT     TOP 100 PERCENT dbo.customer.code, dbo.customer.name, dbo.customer.address, dbo.customer.telephone, dbo.customer.telephone1, dbo.customer.brand, 
                      dbo.customer.model, dbo.customer.vehicleno, dbo.customer.engineno, dbo.customer.chessisno, dbo.customer.datepurchased, dbo.customer.discount, 
                      dbo.customer.lastentry, dbo.customer.dueamount, dbo.customer.creditlimit, dbo.customer.cusgtn, dbo.customer.BadDetor, dbo.customer.Route, 
                      dbo.customer.CreditPeriod, dbo.customer.Category, dbo.Model.description AS ModelDesc
FROM         dbo.customer INNER JOIN
                      dbo.Model ON dbo.customer.model = dbo.Model.code
ORDER BY dbo.customer.ID

GO
/****** Object:  Table [dbo].[PO]    Script Date: 18/04/2026 15:05:22 ******/
SET ANSI_NULLS ON
GO
SET QUOTED_IDENTIFIER ON
GO
CREATE TABLE [dbo].[PO](
	[no] [numeric](10, 0) IDENTITY(1,1) NOT NULL,
	[date] [smalldatetime] NULL,
	[time] [nvarchar](25) NULL,
	[DateFrom] [smalldatetime] NULL,
	[DateTo] [smalldatetime] NULL,
 CONSTRAINT [PK_PO] PRIMARY KEY CLUSTERED 
(
	[no] ASC
)WITH (PAD_INDEX = OFF, STATISTICS_NORECOMPUTE = OFF, IGNORE_DUP_KEY = OFF, ALLOW_ROW_LOCKS = ON, ALLOW_PAGE_LOCKS = ON, OPTIMIZE_FOR_SEQUENTIAL_KEY = OFF) ON [PRIMARY]
) ON [PRIMARY]
GO
/****** Object:  Table [dbo].[PoTra]    Script Date: 18/04/2026 15:05:22 ******/
SET ANSI_NULLS ON
GO
SET QUOTED_IDENTIFIER ON
GO
CREATE TABLE [dbo].[PoTra](
	[no] [numeric](10, 0) NULL,
	[code] [nvarchar](25) NULL,
	[qty] [float] NULL,
	[supplier] [nvarchar](10) NULL,
	[ID] [numeric](10, 0) IDENTITY(1,1) NOT NULL
) ON [PRIMARY]
GO
/****** Object:  View [dbo].[VwPo]    Script Date: 18/04/2026 15:05:22 ******/
SET ANSI_NULLS ON
GO
SET QUOTED_IDENTIFIER ON
GO
CREATE VIEW [dbo].[VwPo]
AS
SELECT     dbo.PO.[no], dbo.PO.[date], dbo.PO.[time], dbo.PO.DateFrom, dbo.PO.DateTo, dbo.PoTra.code, dbo.STOCKMASTER.description, dbo.PoTra.qty, dbo.PoTra.supplier, 
                      dbo.suplier.name, dbo.suplier.address, dbo.suplier.telephone, dbo.suplier.telephone1
FROM         dbo.suplier RIGHT OUTER JOIN
                      dbo.PoTra ON dbo.suplier.code = dbo.PoTra.supplier LEFT OUTER JOIN
                      dbo.STOCKMASTER ON dbo.PoTra.code = dbo.STOCKMASTER.code RIGHT OUTER JOIN
                      dbo.PO ON dbo.PoTra.[no] = dbo.PO.[no]
GO
/****** Object:  View [dbo].[vwTableList]    Script Date: 18/04/2026 15:05:22 ******/
SET ANSI_NULLS ON
GO
SET QUOTED_IDENTIFIER ON
GO
CREATE VIEW [dbo].[vwTableList]
AS
SELECT     TOP 100 PERCENT dbo.sysobjects.xtype AS objType, dbo.sysobjects.name AS objName, dbo.syscolumns.name AS colName, dbo.systypes.name AS colType, 
                      dbo.syscomments.text AS colDefault, dbo.syscolumns.length AS colLength, dbo.syscolumns.status, dbo.syscolumns.colid, dbo.syscolumns.id
FROM         dbo.systypes RIGHT OUTER JOIN
                      dbo.syscolumns ON dbo.systypes.xtype = dbo.syscolumns.xtype LEFT OUTER JOIN
                      dbo.sysobjects ON dbo.syscolumns.id = dbo.sysobjects.id LEFT OUTER JOIN
                      dbo.syscomments ON dbo.syscolumns.cdefault = dbo.syscomments.id
WHERE     (dbo.sysobjects.xtype = 'U') AND (dbo.sysobjects.status > 0) AND (dbo.systypes.name <> N'sysname')
ORDER BY dbo.sysobjects.name, dbo.syscolumns.colid
GO
/****** Object:  Table [dbo].[Banks]    Script Date: 18/04/2026 15:05:22 ******/
SET ANSI_NULLS ON
GO
SET QUOTED_IDENTIFIER ON
GO
CREATE TABLE [dbo].[Banks](
	[code] [nvarchar](10) NOT NULL,
	[description] [nvarchar](50) NULL,
	[ID] [numeric](18, 0) IDENTITY(1,1) NOT NULL
) ON [PRIMARY]
GO
/****** Object:  Table [dbo].[byke]    Script Date: 18/04/2026 15:05:22 ******/
SET ANSI_NULLS ON
GO
SET QUOTED_IDENTIFIER ON
GO
CREATE TABLE [dbo].[byke](
	[code] [nvarchar](50) NULL,
	[description] [nvarchar](50) NULL,
	[ID] [numeric](18, 0) IDENTITY(1,1) NOT NULL
) ON [PRIMARY]
GO
SET ANSI_PADDING ON
GO
/****** Object:  Index [IX_byke]    Script Date: 18/04/2026 15:05:22 ******/
CREATE CLUSTERED INDEX [IX_byke] ON [dbo].[byke]
(
	[code] ASC
)WITH (PAD_INDEX = OFF, STATISTICS_NORECOMPUTE = OFF, SORT_IN_TEMPDB = OFF, DROP_EXISTING = OFF, ONLINE = OFF, ALLOW_ROW_LOCKS = ON, ALLOW_PAGE_LOCKS = ON, OPTIMIZE_FOR_SEQUENTIAL_KEY = OFF) ON [PRIMARY]
GO
/****** Object:  Table [dbo].[CashBalance]    Script Date: 18/04/2026 15:05:22 ******/
SET ANSI_NULLS ON
GO
SET QUOTED_IDENTIFIER ON
GO
CREATE TABLE [dbo].[CashBalance](
	[Balance] [float] NULL
) ON [PRIMARY]
GO
/****** Object:  Index [IX_CashBalance]    Script Date: 18/04/2026 15:05:22 ******/
CREATE CLUSTERED INDEX [IX_CashBalance] ON [dbo].[CashBalance]
(
	[Balance] ASC
)WITH (PAD_INDEX = OFF, STATISTICS_NORECOMPUTE = OFF, SORT_IN_TEMPDB = OFF, DROP_EXISTING = OFF, ONLINE = OFF, ALLOW_ROW_LOCKS = ON, ALLOW_PAGE_LOCKS = ON, OPTIMIZE_FOR_SEQUENTIAL_KEY = OFF) ON [PRIMARY]
GO
/****** Object:  Table [dbo].[Catlog]    Script Date: 18/04/2026 15:05:22 ******/
SET ANSI_NULLS ON
GO
SET QUOTED_IDENTIFIER ON
GO
CREATE TABLE [dbo].[Catlog](
	[CatlogDesc] [char](50) NOT NULL,
	[Image] [char](255) NULL,
	[id] [numeric](18, 0) IDENTITY(1,1) NOT NULL,
	[Picture] [image] NULL,
 CONSTRAINT [PK_Catlog] PRIMARY KEY CLUSTERED 
(
	[CatlogDesc] ASC
)WITH (PAD_INDEX = OFF, STATISTICS_NORECOMPUTE = OFF, IGNORE_DUP_KEY = OFF, ALLOW_ROW_LOCKS = ON, ALLOW_PAGE_LOCKS = ON, OPTIMIZE_FOR_SEQUENTIAL_KEY = OFF) ON [PRIMARY]
) ON [PRIMARY] TEXTIMAGE_ON [PRIMARY]
GO
/****** Object:  Table [dbo].[CheqPrint]    Script Date: 18/04/2026 15:05:22 ******/
SET ANSI_NULLS ON
GO
SET QUOTED_IDENTIFIER ON
GO
CREATE TABLE [dbo].[CheqPrint](
	[Bank] [char](10) NULL,
	[Name] [nchar](50) NULL,
	[Description] [nchar](50) NULL,
	[CheqNo] [nchar](20) NOT NULL,
	[Date] [smalldatetime] NULL,
	[Amount] [float] NULL,
	[TrDate] [smalldatetime] NULL,
	[Id] [numeric](18, 0) IDENTITY(1,1) NOT NULL,
 CONSTRAINT [PK_CheqPrint] PRIMARY KEY CLUSTERED 
(
	[CheqNo] ASC
)WITH (PAD_INDEX = OFF, STATISTICS_NORECOMPUTE = OFF, IGNORE_DUP_KEY = OFF, ALLOW_ROW_LOCKS = ON, ALLOW_PAGE_LOCKS = ON, OPTIMIZE_FOR_SEQUENTIAL_KEY = OFF) ON [PRIMARY]
) ON [PRIMARY]
GO
/****** Object:  Table [dbo].[company]    Script Date: 18/04/2026 15:05:22 ******/
SET ANSI_NULLS ON
GO
SET QUOTED_IDENTIFIER ON
GO
CREATE TABLE [dbo].[company](
	[name] [nvarchar](25) NULL,
	[address] [nvarchar](70) NULL,
	[telephone] [nvarchar](50) NULL,
	[email] [nvarchar](15) NULL
) ON [PRIMARY]
GO
SET ANSI_PADDING ON
GO
/****** Object:  Index [IX_company]    Script Date: 18/04/2026 15:05:22 ******/
CREATE CLUSTERED INDEX [IX_company] ON [dbo].[company]
(
	[name] ASC
)WITH (PAD_INDEX = OFF, STATISTICS_NORECOMPUTE = OFF, SORT_IN_TEMPDB = OFF, DROP_EXISTING = OFF, ONLINE = OFF, ALLOW_ROW_LOCKS = ON, ALLOW_PAGE_LOCKS = ON, OPTIMIZE_FOR_SEQUENTIAL_KEY = OFF) ON [PRIMARY]
GO
/****** Object:  Table [dbo].[Control]    Script Date: 18/04/2026 15:05:22 ******/
SET ANSI_NULLS ON
GO
SET QUOTED_IDENTIFIER ON
GO
CREATE TABLE [dbo].[Control](
	[ID] [nchar](1000) NOT NULL
) ON [PRIMARY]
GO
/****** Object:  Table [dbo].[Discount]    Script Date: 18/04/2026 15:05:22 ******/
SET ANSI_NULLS ON
GO
SET QUOTED_IDENTIFIER ON
GO
CREATE TABLE [dbo].[Discount](
	[from] [float] NULL,
	[to] [float] NULL,
	[rate] [float] NULL,
	[type] [int] NULL,
	[type1] [int] NULL
) ON [PRIMARY]
GO
/****** Object:  Index [IX_Discount]    Script Date: 18/04/2026 15:05:22 ******/
CREATE CLUSTERED INDEX [IX_Discount] ON [dbo].[Discount]
(
	[type] ASC,
	[type1] ASC,
	[from] ASC
)WITH (PAD_INDEX = OFF, STATISTICS_NORECOMPUTE = OFF, SORT_IN_TEMPDB = OFF, DROP_EXISTING = OFF, ONLINE = OFF, ALLOW_ROW_LOCKS = ON, ALLOW_PAGE_LOCKS = ON, OPTIMIZE_FOR_SEQUENTIAL_KEY = OFF) ON [PRIMARY]
GO
/****** Object:  Table [dbo].[DiscountItems]    Script Date: 18/04/2026 15:05:22 ******/
SET ANSI_NULLS ON
GO
SET QUOTED_IDENTIFIER ON
GO
CREATE TABLE [dbo].[DiscountItems](
	[CODE] [nvarchar](25) NOT NULL,
	[QTY] [float] NOT NULL,
	[QTY1] [float] NULL,
	[TYPE] [int] NULL,
	[DISCOUNT] [float] NOT NULL
) ON [PRIMARY]
GO
/****** Object:  Table [dbo].[DiscountPrice]    Script Date: 18/04/2026 15:05:22 ******/
SET ANSI_NULLS ON
GO
SET QUOTED_IDENTIFIER ON
GO
CREATE TABLE [dbo].[DiscountPrice](
	[PRICE] [float] NOT NULL,
	[PRICE1] [float] NULL,
	[DISCOUNT] [float] NOT NULL,
	[RoundValue] [float] NULL,
	[RoundDirection] [float] NULL
) ON [PRIMARY]
GO
/****** Object:  Table [dbo].[DocNumber]    Script Date: 18/04/2026 15:05:22 ******/
SET ANSI_NULLS ON
GO
SET QUOTED_IDENTIFIER ON
GO
CREATE TABLE [dbo].[DocNumber](
	[DocId] [nchar](6) NULL,
	[DocNo] [numeric](18, 0) NULL
) ON [PRIMARY]
GO
/****** Object:  Table [dbo].[Generic]    Script Date: 18/04/2026 15:05:22 ******/
SET ANSI_NULLS ON
GO
SET QUOTED_IDENTIFIER ON
GO
CREATE TABLE [dbo].[Generic](
	[Code] [nchar](10) NOT NULL,
	[Description] [nchar](50) NOT NULL,
	[Id] [numeric](18, 0) NOT NULL
) ON [PRIMARY]
GO
/****** Object:  Table [dbo].[GroupDetails]    Script Date: 18/04/2026 15:05:22 ******/
SET ANSI_NULLS ON
GO
SET QUOTED_IDENTIFIER ON
GO
CREATE TABLE [dbo].[GroupDetails](
	[GroupCode] [nvarchar](10) NULL,
	[ItemCode] [nvarchar](12) NULL,
	[rate] [float] NULL
) ON [PRIMARY]
GO
SET ANSI_PADDING ON
GO
/****** Object:  Index [IX_GroupDetails]    Script Date: 18/04/2026 15:05:22 ******/
CREATE CLUSTERED INDEX [IX_GroupDetails] ON [dbo].[GroupDetails]
(
	[GroupCode] ASC
)WITH (PAD_INDEX = OFF, STATISTICS_NORECOMPUTE = OFF, SORT_IN_TEMPDB = OFF, DROP_EXISTING = OFF, ONLINE = OFF, ALLOW_ROW_LOCKS = ON, ALLOW_PAGE_LOCKS = ON, OPTIMIZE_FOR_SEQUENTIAL_KEY = OFF) ON [PRIMARY]
GO
/****** Object:  Table [dbo].[GroupTrans]    Script Date: 18/04/2026 15:05:22 ******/
SET ANSI_NULLS ON
GO
SET QUOTED_IDENTIFIER ON
GO
CREATE TABLE [dbo].[GroupTrans](
	[no] [nvarchar](15) NULL,
	[code] [nvarchar](20) NULL,
	[qty] [float] NULL,
	[SellingRate] [float] NULL,
	[discount] [float] NULL,
	[value] [float] NULL,
	[groupcode] [nvarchar](10) NULL,
	[no2] [smallint] NULL
) ON [PRIMARY]
GO
SET ANSI_PADDING ON
GO
/****** Object:  Index [IX_GroupTrans]    Script Date: 18/04/2026 15:05:22 ******/
CREATE CLUSTERED INDEX [IX_GroupTrans] ON [dbo].[GroupTrans]
(
	[no] ASC
)WITH (PAD_INDEX = OFF, STATISTICS_NORECOMPUTE = OFF, SORT_IN_TEMPDB = OFF, DROP_EXISTING = OFF, ONLINE = OFF, ALLOW_ROW_LOCKS = ON, ALLOW_PAGE_LOCKS = ON, OPTIMIZE_FOR_SEQUENTIAL_KEY = OFF) ON [PRIMARY]
GO
/****** Object:  Table [dbo].[InterChange_Tmp]    Script Date: 18/04/2026 15:05:22 ******/
SET ANSI_NULLS ON
GO
SET QUOTED_IDENTIFIER ON
GO
CREATE TABLE [dbo].[InterChange_Tmp](
	[Code] [nvarchar](25) NOT NULL,
	[Description] [nvarchar](100) NOT NULL,
	[IntChange] [nvarchar](25) NOT NULL,
	[Replace] [nvarchar](25) NOT NULL
) ON [PRIMARY]
GO
/****** Object:  Table [dbo].[InvoiceNotes]    Script Date: 18/04/2026 15:05:22 ******/
SET ANSI_NULLS ON
GO
SET QUOTED_IDENTIFIER ON
GO
CREATE TABLE [dbo].[InvoiceNotes](
	[Remark] [nvarchar](100) NOT NULL,
	[ID] [numeric](18, 0) IDENTITY(1,1) NOT NULL,
 CONSTRAINT [PK_InvoiceNotes] PRIMARY KEY CLUSTERED 
(
	[Remark] ASC
)WITH (PAD_INDEX = OFF, STATISTICS_NORECOMPUTE = OFF, IGNORE_DUP_KEY = OFF, ALLOW_ROW_LOCKS = ON, ALLOW_PAGE_LOCKS = ON, OPTIMIZE_FOR_SEQUENTIAL_KEY = OFF) ON [PRIMARY]
) ON [PRIMARY]
GO
/****** Object:  Table [dbo].[jobtype]    Script Date: 18/04/2026 15:05:22 ******/
SET ANSI_NULLS ON
GO
SET QUOTED_IDENTIFIER ON
GO
CREATE TABLE [dbo].[jobtype](
	[code] [nvarchar](10) NULL,
	[description] [nvarchar](50) NULL,
	[ID] [numeric](18, 0) IDENTITY(1,1) NOT NULL
) ON [PRIMARY]
GO
SET ANSI_PADDING ON
GO
/****** Object:  Index [IX_jobtype]    Script Date: 18/04/2026 15:05:22 ******/
CREATE CLUSTERED INDEX [IX_jobtype] ON [dbo].[jobtype]
(
	[code] ASC
)WITH (PAD_INDEX = OFF, STATISTICS_NORECOMPUTE = OFF, SORT_IN_TEMPDB = OFF, DROP_EXISTING = OFF, ONLINE = OFF, ALLOW_ROW_LOCKS = ON, ALLOW_PAGE_LOCKS = ON, OPTIMIZE_FOR_SEQUENTIAL_KEY = OFF) ON [PRIMARY]
GO
/****** Object:  Table [dbo].[location]    Script Date: 18/04/2026 15:05:22 ******/
SET ANSI_NULLS ON
GO
SET QUOTED_IDENTIFIER ON
GO
CREATE TABLE [dbo].[location](
	[code] [nvarchar](25) NULL,
	[description] [nvarchar](50) NULL,
	[ID] [numeric](18, 0) IDENTITY(1,1) NOT NULL
) ON [PRIMARY]
GO
SET ANSI_PADDING ON
GO
/****** Object:  Index [IX_location]    Script Date: 18/04/2026 15:05:22 ******/
CREATE CLUSTERED INDEX [IX_location] ON [dbo].[location]
(
	[code] ASC
)WITH (PAD_INDEX = OFF, STATISTICS_NORECOMPUTE = OFF, SORT_IN_TEMPDB = OFF, DROP_EXISTING = OFF, ONLINE = OFF, ALLOW_ROW_LOCKS = ON, ALLOW_PAGE_LOCKS = ON, OPTIMIZE_FOR_SEQUENTIAL_KEY = OFF) ON [PRIMARY]
GO
/****** Object:  Table [dbo].[LogTrans]    Script Date: 18/04/2026 15:05:22 ******/
SET ANSI_NULLS ON
GO
SET QUOTED_IDENTIFIER ON
GO
CREATE TABLE [dbo].[LogTrans](
	[User] [char](10) NULL,
	[LogDate] [datetime] NULL
) ON [PRIMARY]
GO
/****** Object:  Table [dbo].[mainlocation]    Script Date: 18/04/2026 15:05:22 ******/
SET ANSI_NULLS ON
GO
SET QUOTED_IDENTIFIER ON
GO
CREATE TABLE [dbo].[mainlocation](
	[code] [nvarchar](10) NULL,
	[description] [nvarchar](50) NULL
) ON [PRIMARY]
GO
SET ANSI_PADDING ON
GO
/****** Object:  Index [IX_mainlocation]    Script Date: 18/04/2026 15:05:22 ******/
CREATE CLUSTERED INDEX [IX_mainlocation] ON [dbo].[mainlocation]
(
	[code] ASC
)WITH (PAD_INDEX = OFF, STATISTICS_NORECOMPUTE = OFF, SORT_IN_TEMPDB = OFF, DROP_EXISTING = OFF, ONLINE = OFF, ALLOW_ROW_LOCKS = ON, ALLOW_PAGE_LOCKS = ON, OPTIMIZE_FOR_SEQUENTIAL_KEY = OFF) ON [PRIMARY]
GO
/****** Object:  Table [dbo].[OrderType]    Script Date: 18/04/2026 15:05:22 ******/
SET ANSI_NULLS ON
GO
SET QUOTED_IDENTIFIER ON
GO
CREATE TABLE [dbo].[OrderType](
	[OrdTypeCode] [nchar](2) NULL,
	[OrdTypeDesc] [nchar](40) NULL,
	[Id] [int] IDENTITY(1,1) NOT NULL
) ON [PRIMARY]
GO
/****** Object:  Table [dbo].[PackSize]    Script Date: 18/04/2026 15:05:22 ******/
SET ANSI_NULLS ON
GO
SET QUOTED_IDENTIFIER ON
GO
CREATE TABLE [dbo].[PackSize](
	[Code] [nvarchar](10) NOT NULL,
	[description] [nvarchar](50) NOT NULL,
	[ID] [numeric](18, 0) IDENTITY(1,1) NOT NULL
) ON [PRIMARY]
GO
/****** Object:  Table [dbo].[printers]    Script Date: 18/04/2026 15:05:22 ******/
SET ANSI_NULLS ON
GO
SET QUOTED_IDENTIFIER ON
GO
CREATE TABLE [dbo].[printers](
	[Name] [char](30) NULL
) ON [PRIMARY]
GO
/****** Object:  Table [dbo].[Route]    Script Date: 18/04/2026 15:05:22 ******/
SET ANSI_NULLS ON
GO
SET QUOTED_IDENTIFIER ON
GO
CREATE TABLE [dbo].[Route](
	[code] [nvarchar](10) NOT NULL,
	[description] [nvarchar](50) NULL,
	[ID] [numeric](18, 0) IDENTITY(1,1) NOT NULL
) ON [PRIMARY]
GO
/****** Object:  Table [dbo].[Serial]    Script Date: 18/04/2026 15:05:22 ******/
SET ANSI_NULLS ON
GO
SET QUOTED_IDENTIFIER ON
GO
CREATE TABLE [dbo].[Serial](
	[Code] [nvarchar](50) NULL
) ON [PRIMARY]
GO
/****** Object:  Table [dbo].[SerialNo]    Script Date: 18/04/2026 15:05:22 ******/
SET ANSI_NULLS ON
GO
SET QUOTED_IDENTIFIER ON
GO
CREATE TABLE [dbo].[SerialNo](
	[ID] [numeric](18, 0) IDENTITY(1,1) NOT NULL,
	[code] [nvarchar](25) NOT NULL,
	[SN] [nchar](25) NOT NULL
) ON [PRIMARY]
GO
/****** Object:  Table [dbo].[Setup]    Script Date: 18/04/2026 15:05:22 ******/
SET ANSI_NULLS ON
GO
SET QUOTED_IDENTIFIER ON
GO
CREATE TABLE [dbo].[Setup](
	[Value] [char](30) NULL,
	[desc] [char](30) NULL
) ON [PRIMARY]
GO
/****** Object:  Table [dbo].[SubCatagory]    Script Date: 18/04/2026 15:05:22 ******/
SET ANSI_NULLS ON
GO
SET QUOTED_IDENTIFIER ON
GO
CREATE TABLE [dbo].[SubCatagory](
	[code] [nvarchar](10) NULL,
	[description] [nvarchar](50) NULL,
	[discount] [int] NULL,
	[ID] [numeric](18, 0) IDENTITY(1,1) NOT NULL
) ON [PRIMARY]
GO
/****** Object:  Table [dbo].[TblImport]    Script Date: 18/04/2026 15:05:22 ******/
SET ANSI_NULLS ON
GO
SET QUOTED_IDENTIFIER ON
GO
CREATE TABLE [dbo].[TblImport](
	[tblname] [nvarchar](25) NOT NULL,
	[fldname] [nvarchar](5) NULL,
 CONSTRAINT [PK_TblImport] PRIMARY KEY CLUSTERED 
(
	[tblname] ASC
)WITH (PAD_INDEX = OFF, STATISTICS_NORECOMPUTE = OFF, IGNORE_DUP_KEY = OFF, ALLOW_ROW_LOCKS = ON, ALLOW_PAGE_LOCKS = ON, OPTIMIZE_FOR_SEQUENTIAL_KEY = OFF) ON [PRIMARY]
) ON [PRIMARY]
GO
/****** Object:  Table [dbo].[User]    Script Date: 18/04/2026 15:05:22 ******/
SET ANSI_NULLS ON
GO
SET QUOTED_IDENTIFIER ON
GO
CREATE TABLE [dbo].[User](
	[user] [nvarchar](10) NULL,
	[password] [nvarchar](30) NULL,
	[type] [int] NULL,
	[ID] [numeric](18, 0) IDENTITY(1,1) NOT NULL
) ON [PRIMARY]
GO
SET ANSI_PADDING ON
GO
/****** Object:  Index [IX_User]    Script Date: 18/04/2026 15:05:22 ******/
CREATE CLUSTERED INDEX [IX_User] ON [dbo].[User]
(
	[user] ASC
)WITH (PAD_INDEX = OFF, STATISTICS_NORECOMPUTE = OFF, SORT_IN_TEMPDB = OFF, DROP_EXISTING = OFF, ONLINE = OFF, ALLOW_ROW_LOCKS = ON, ALLOW_PAGE_LOCKS = ON, OPTIMIZE_FOR_SEQUENTIAL_KEY = OFF) ON [PRIMARY]
GO
/****** Object:  Index [IX_PoTra]    Script Date: 18/04/2026 15:05:22 ******/
CREATE NONCLUSTERED INDEX [IX_PoTra] ON [dbo].[PoTra]
(
	[no] ASC
)WITH (PAD_INDEX = OFF, STATISTICS_NORECOMPUTE = OFF, SORT_IN_TEMPDB = OFF, DROP_EXISTING = OFF, ONLINE = OFF, ALLOW_ROW_LOCKS = ON, ALLOW_PAGE_LOCKS = ON, OPTIMIZE_FOR_SEQUENTIAL_KEY = OFF) ON [PRIMARY]
GO
ALTER TABLE [dbo].[Adj_Head] ADD  CONSTRAINT [DF_Adj_Head_date]  DEFAULT (1 / 1 / 1900) FOR [date]
GO
ALTER TABLE [dbo].[Adj_Head] ADD  CONSTRAINT [DF_Adj_Head_user]  DEFAULT (N'n/a') FOR [user]
GO
ALTER TABLE [dbo].[Adj_Head] ADD  CONSTRAINT [DF_Adj_Head_time]  DEFAULT (N'00:00') FOR [time]
GO
ALTER TABLE [dbo].[Adj_Head] ADD  CONSTRAINT [DF_Adj_Head_adjtype]  DEFAULT ('n/a') FOR [adjtype]
GO
ALTER TABLE [dbo].[Adj_Trans] ADD  CONSTRAINT [DF_Adj_Trans_no]  DEFAULT (0) FOR [no]
GO
ALTER TABLE [dbo].[Adj_Trans] ADD  CONSTRAINT [DF_Adj_Trans_code]  DEFAULT (N'n/a') FOR [code]
GO
ALTER TABLE [dbo].[Adj_Trans] ADD  CONSTRAINT [DF_Adj_Trans_qty]  DEFAULT (0) FOR [qty]
GO
ALTER TABLE [dbo].[Adj_Trans] ADD  CONSTRAINT [DF_Adj_Trans_Rate]  DEFAULT (0) FOR [Rate]
GO
ALTER TABLE [dbo].[AdjTypes] ADD  CONSTRAINT [DF_AdjTypes_code]  DEFAULT (N'N/A') FOR [code]
GO
ALTER TABLE [dbo].[AdjTypes] ADD  CONSTRAINT [DF_AdjTypes_description]  DEFAULT (N'N/A') FOR [description]
GO
ALTER TABLE [dbo].[BackOrder] ADD  CONSTRAINT [DF_BackOrder_date]  DEFAULT (1 / 1 / 1900) FOR [date]
GO
ALTER TABLE [dbo].[BackOrder] ADD  CONSTRAINT [DF_BackOrder_time]  DEFAULT (N'00:00:00') FOR [time]
GO
ALTER TABLE [dbo].[BackOrder] ADD  CONSTRAINT [DF_BackOrder_Customer]  DEFAULT ('N/A') FOR [Customer]
GO
ALTER TABLE [dbo].[BackOrder] ADD  CONSTRAINT [DF_BackOrder_InvNo]  DEFAULT (0) FOR [InvNo]
GO
ALTER TABLE [dbo].[BackOrderTra] ADD  CONSTRAINT [DF_BackOrderTra_no]  DEFAULT (0) FOR [no]
GO
ALTER TABLE [dbo].[BackOrderTra] ADD  CONSTRAINT [DF_BackOrderTra_code]  DEFAULT (N'N/A') FOR [code]
GO
ALTER TABLE [dbo].[BackOrderTra] ADD  CONSTRAINT [DF_BackOrderTra_qty]  DEFAULT (0) FOR [qty]
GO
ALTER TABLE [dbo].[Bank] ADD  CONSTRAINT [DF_Bank_Balance]  DEFAULT (0) FOR [Balance]
GO
ALTER TABLE [dbo].[BankDeposit] ADD  CONSTRAINT [DF_BankDeposit_BankCode]  DEFAULT (N'n/a') FOR [BankCode]
GO
ALTER TABLE [dbo].[BankDeposit] ADD  CONSTRAINT [DF_BankDeposit_Date]  DEFAULT (1 / 1 / 1900) FOR [Date]
GO
ALTER TABLE [dbo].[BankDeposit] ADD  CONSTRAINT [DF_BankDeposit_Amiunt]  DEFAULT (0) FOR [Amount]
GO
ALTER TABLE [dbo].[BankDeposit] ADD  CONSTRAINT [DF_BankDeposit_TYPE]  DEFAULT (1) FOR [TYPE]
GO
ALTER TABLE [dbo].[BankDeposit] ADD  CONSTRAINT [DF_BankDeposit_RealizedOn]  DEFAULT (1 / 1 / 1900) FOR [RealizedOn]
GO
ALTER TABLE [dbo].[BankDeposit] ADD  CONSTRAINT [DF_BankDeposit_CheqBankAcount]  DEFAULT (N'N/A') FOR [CheqBankAcount]
GO
ALTER TABLE [dbo].[Banks] ADD  CONSTRAINT [DF_Banks_code]  DEFAULT (N'N/A') FOR [code]
GO
ALTER TABLE [dbo].[Banks] ADD  CONSTRAINT [DF_Banks_description]  DEFAULT (N'N/A') FOR [description]
GO
ALTER TABLE [dbo].[BOQ] ADD  CONSTRAINT [DF_BOQ_MainProduct]  DEFAULT (N'N/A') FOR [MainProduct]
GO
ALTER TABLE [dbo].[BOQ] ADD  CONSTRAINT [DF_BOQ_MaterialProduct]  DEFAULT (N'N/A') FOR [MaterialProduct]
GO
ALTER TABLE [dbo].[BOQ] ADD  CONSTRAINT [DF_BOQ_Qty]  DEFAULT (0) FOR [Qty]
GO
ALTER TABLE [dbo].[BOQ] ADD  CONSTRAINT [DF_BOQ_Type]  DEFAULT (0) FOR [Type]
GO
ALTER TABLE [dbo].[Brand] ADD  CONSTRAINT [DF_Brand_code]  DEFAULT (N'N/A') FOR [code]
GO
ALTER TABLE [dbo].[Brand] ADD  CONSTRAINT [DF_Brand_description]  DEFAULT (N'N/A') FOR [description]
GO
ALTER TABLE [dbo].[byke] ADD  CONSTRAINT [DF_byke_code]  DEFAULT (N'n/a') FOR [code]
GO
ALTER TABLE [dbo].[byke] ADD  CONSTRAINT [DF_byke_description]  DEFAULT (N'n/a') FOR [description]
GO
ALTER TABLE [dbo].[CashBalance] ADD  CONSTRAINT [DF_CashBalance_Balance]  DEFAULT (0) FOR [Balance]
GO
ALTER TABLE [dbo].[cashhandle] ADD  CONSTRAINT [DF_cashhandle_ref]  DEFAULT (0) FOR [ref]
GO
ALTER TABLE [dbo].[cashhandle] ADD  CONSTRAINT [DF_cashhandle_date]  DEFAULT (1 / 1 / 1900) FOR [date]
GO
ALTER TABLE [dbo].[cashhandle] ADD  CONSTRAINT [DF_cashhandle_amount]  DEFAULT (0) FOR [amount]
GO
ALTER TABLE [dbo].[cashhandle] ADD  CONSTRAINT [DF_cashhandle_method]  DEFAULT (0) FOR [method]
GO
ALTER TABLE [dbo].[cashhandle] ADD  CONSTRAINT [DF_cashhandle_cheque]  DEFAULT (0) FOR [cheque]
GO
ALTER TABLE [dbo].[cashhandle] ADD  CONSTRAINT [DF_cashhandle_realised]  DEFAULT (1 / 1 / 1900) FOR [realised]
GO
ALTER TABLE [dbo].[cashhandle] ADD  CONSTRAINT [DF_cashhandle_description]  DEFAULT (0) FOR [description]
GO
ALTER TABLE [dbo].[cashhandle] ADD  CONSTRAINT [DF_cashhandle_type]  DEFAULT (0) FOR [type]
GO
ALTER TABLE [dbo].[cashhandle] ADD  CONSTRAINT [DF_cashhandle_redate]  DEFAULT (1 / 1 / 1900) FOR [redate]
GO
ALTER TABLE [dbo].[cashhandle] ADD  CONSTRAINT [DF_cashhandle_type1]  DEFAULT (0) FOR [type1]
GO
ALTER TABLE [dbo].[cashhandle] ADD  CONSTRAINT [DF_cashhandle_doc]  DEFAULT ('n/a') FOR [doc]
GO
ALTER TABLE [dbo].[cashhandle] ADD  CONSTRAINT [DF_cashhandle_refund]  DEFAULT (0) FOR [refund]
GO
ALTER TABLE [dbo].[cashhandle] ADD  CONSTRAINT [DF_cashhandle_bankCode]  DEFAULT ('N/A') FOR [bankCode]
GO
ALTER TABLE [dbo].[cashhandle] ADD  CONSTRAINT [DF_cashhandle_RecNo]  DEFAULT (N'N/A') FOR [RecNo]
GO
ALTER TABLE [dbo].[cashhandle] ADD  CONSTRAINT [DF_cashhandle_ExpType]  DEFAULT (N'N/A') FOR [ExpType]
GO
ALTER TABLE [dbo].[cashhandle] ADD  CONSTRAINT [DF_cashhandle_Category]  DEFAULT (N'N/A') FOR [Category]
GO
ALTER TABLE [dbo].[cashhandle] ADD  CONSTRAINT [DF_cashhandle_InvType]  DEFAULT (1) FOR [InvType]
GO
ALTER TABLE [dbo].[cashhandle] ADD  CONSTRAINT [DF_cashhandle_CashRec]  DEFAULT (0) FOR [CashRec]
GO
ALTER TABLE [dbo].[cashhandle] ADD  CONSTRAINT [DF_cashhandle_Deposited]  DEFAULT (0) FOR [Deposited]
GO
ALTER TABLE [dbo].[cashhandle] ADD  CONSTRAINT [DF_cashhandle_Depositedon]  DEFAULT (1 / 1 / 1900) FOR [Depositedon]
GO
ALTER TABLE [dbo].[cashhandle] ADD  CONSTRAINT [DF_cashhandle_DocId]  DEFAULT (0) FOR [DocId]
GO
ALTER TABLE [dbo].[catagory] ADD  CONSTRAINT [DF_catagory_description]  DEFAULT (N'n/a') FOR [description]
GO
ALTER TABLE [dbo].[catagory] ADD  CONSTRAINT [DF_catagory_discount]  DEFAULT (0) FOR [discount]
GO
ALTER TABLE [dbo].[Catlog] ADD  CONSTRAINT [DF_Table1_CatlogDesc]  DEFAULT ('N/A') FOR [CatlogDesc]
GO
ALTER TABLE [dbo].[Catlog] ADD  CONSTRAINT [DF_Catlog_Image]  DEFAULT ('N/A') FOR [Image]
GO
ALTER TABLE [dbo].[CheqPrint] ADD  CONSTRAINT [DF_CheqPrint_Bank]  DEFAULT ('N/A') FOR [Bank]
GO
ALTER TABLE [dbo].[CheqPrint] ADD  CONSTRAINT [DF_CheqPrint_Name]  DEFAULT (N'N/A') FOR [Name]
GO
ALTER TABLE [dbo].[CheqPrint] ADD  CONSTRAINT [DF_CheqPrint_Description]  DEFAULT (N'N/A') FOR [Description]
GO
ALTER TABLE [dbo].[CheqPrint] ADD  CONSTRAINT [DF_CheqPrint_CheqNo]  DEFAULT (N'N/A') FOR [CheqNo]
GO
ALTER TABLE [dbo].[CheqPrint] ADD  CONSTRAINT [DF_CheqPrint_Date]  DEFAULT (1 / 1 / 1900) FOR [Date]
GO
ALTER TABLE [dbo].[CheqPrint] ADD  CONSTRAINT [DF_CheqPrint_Amount]  DEFAULT (0) FOR [Amount]
GO
ALTER TABLE [dbo].[CheqPrint] ADD  CONSTRAINT [DF_CheqPrint_TrDate]  DEFAULT (1 / 1 / 1900) FOR [TrDate]
GO
ALTER TABLE [dbo].[Color] ADD  CONSTRAINT [DF_Color_code]  DEFAULT (N'N/A') FOR [code]
GO
ALTER TABLE [dbo].[Color] ADD  CONSTRAINT [DF_Color_description]  DEFAULT (N'N/A') FOR [description]
GO
ALTER TABLE [dbo].[company] ADD  CONSTRAINT [DF_company_address]  DEFAULT (N'n/a') FOR [address]
GO
ALTER TABLE [dbo].[company] ADD  CONSTRAINT [DF_company_telephone]  DEFAULT (N'n/a') FOR [telephone]
GO
ALTER TABLE [dbo].[company] ADD  CONSTRAINT [DF_company_email]  DEFAULT (N'n/a') FOR [email]
GO
ALTER TABLE [dbo].[Control] ADD  CONSTRAINT [DF_Control_ID]  DEFAULT (N'N/A') FOR [ID]
GO
ALTER TABLE [dbo].[CusCategory] ADD  CONSTRAINT [DF_CusCategory_CusCat]  DEFAULT (N'N/A') FOR [Code]
GO
ALTER TABLE [dbo].[CusCategory] ADD  CONSTRAINT [DF_CusCategory_CusCatName]  DEFAULT (N'N/A') FOR [Description]
GO
ALTER TABLE [dbo].[customer] ADD  CONSTRAINT [DF_customer_name]  DEFAULT (N'n/a') FOR [name]
GO
ALTER TABLE [dbo].[customer] ADD  CONSTRAINT [DF_customer_address]  DEFAULT (N'n/a') FOR [address]
GO
ALTER TABLE [dbo].[customer] ADD  CONSTRAINT [DF_customer_telephone]  DEFAULT (N'n/a') FOR [telephone]
GO
ALTER TABLE [dbo].[customer] ADD  CONSTRAINT [DF_customer_telephone1]  DEFAULT (N'n/a') FOR [telephone1]
GO
ALTER TABLE [dbo].[customer] ADD  CONSTRAINT [DF_customer_brand]  DEFAULT (N'n/a') FOR [brand]
GO
ALTER TABLE [dbo].[customer] ADD  CONSTRAINT [DF_customer_model]  DEFAULT (N'n/a') FOR [model]
GO
ALTER TABLE [dbo].[customer] ADD  CONSTRAINT [DF_customer_vehicleno]  DEFAULT (N'n/a') FOR [vehicleno]
GO
ALTER TABLE [dbo].[customer] ADD  CONSTRAINT [DF_customer_engineno]  DEFAULT (N'n/a') FOR [engineno]
GO
ALTER TABLE [dbo].[customer] ADD  CONSTRAINT [DF_customer_chessisno]  DEFAULT (N'n/a') FOR [chessisno]
GO
ALTER TABLE [dbo].[customer] ADD  CONSTRAINT [DF_customer_datepurchased]  DEFAULT (1 / 1 / 1900) FOR [datepurchased]
GO
ALTER TABLE [dbo].[customer] ADD  CONSTRAINT [DF_customer_discount]  DEFAULT (0) FOR [discount]
GO
ALTER TABLE [dbo].[customer] ADD  CONSTRAINT [DF_customer_lastentry]  DEFAULT (1 / 1 / 1900) FOR [lastentry]
GO
ALTER TABLE [dbo].[customer] ADD  CONSTRAINT [DF_customer_dueamount]  DEFAULT (0) FOR [dueamount]
GO
ALTER TABLE [dbo].[customer] ADD  CONSTRAINT [DF_customer_creditlimit]  DEFAULT (0) FOR [creditlimit]
GO
ALTER TABLE [dbo].[customer] ADD  CONSTRAINT [DF_customer_cusgtn]  DEFAULT (0) FOR [cusgtn]
GO
ALTER TABLE [dbo].[customer] ADD  CONSTRAINT [DF_customer_BadDetor]  DEFAULT (N'N/A') FOR [BadDetor]
GO
ALTER TABLE [dbo].[customer] ADD  CONSTRAINT [DF_customer_Route]  DEFAULT (N'N/A') FOR [Route]
GO
ALTER TABLE [dbo].[customer] ADD  CONSTRAINT [DF_customer_CreditPeriod]  DEFAULT (0) FOR [CreditPeriod]
GO
ALTER TABLE [dbo].[customer] ADD  CONSTRAINT [DF_customer_Category]  DEFAULT (N'N/A') FOR [Category]
GO
ALTER TABLE [dbo].[customer] ADD  CONSTRAINT [DF_customer_Color]  DEFAULT (N'N/A') FOR [Color]
GO
ALTER TABLE [dbo].[customer] ADD  CONSTRAINT [DF_customer_YearMake]  DEFAULT (0) FOR [YearMake]
GO
ALTER TABLE [dbo].[customer] ADD  CONSTRAINT [DF_customer_1Meter]  DEFAULT (0) FOR [1Meter]
GO
ALTER TABLE [dbo].[customer] ADD  CONSTRAINT [DF_customer_1Service]  DEFAULT (1 / 1 / 1900) FOR [1Service]
GO
ALTER TABLE [dbo].[customer] ADD  CONSTRAINT [DF_customer_AccNo]  DEFAULT ('N/A') FOR [AccNo]
GO
ALTER TABLE [dbo].[customer] ADD  CONSTRAINT [DF_customer_Target]  DEFAULT (0) FOR [Target]
GO
ALTER TABLE [dbo].[customer] ADD  CONSTRAINT [DF_customer_User2Price]  DEFAULT (0) FOR [Use2Price]
GO
ALTER TABLE [dbo].[customer] ADD  CONSTRAINT [DF_customer_Upload]  DEFAULT (0) FOR [Completed]
GO
ALTER TABLE [dbo].[customer] ADD  CONSTRAINT [DF_customer_VAT]  DEFAULT (0) FOR [VATNo]
GO
ALTER TABLE [dbo].[customer] ADD  CONSTRAINT [DF_customer_NotVisible]  DEFAULT (0) FOR [NotVisible]
GO
ALTER TABLE [dbo].[customer] ADD  CONSTRAINT [DF_customer_LoyaltyId]  DEFAULT ('N/A') FOR [LoyaltyId]
GO
ALTER TABLE [dbo].[customer] ADD  CONSTRAINT [DF_customer_Rep]  DEFAULT ('N/A') FOR [Rep]
GO
ALTER TABLE [dbo].[customer] ADD  CONSTRAINT [DF_customer_DOB]  DEFAULT (1 / 1 / 1900) FOR [DOB]
GO
ALTER TABLE [dbo].[Damage] ADD  CONSTRAINT [DF_Damage_Supcode]  DEFAULT (N'N/A') FOR [Supcode]
GO
ALTER TABLE [dbo].[Damage] ADD  CONSTRAINT [DF_Damage_date]  DEFAULT (1 / 1 / 1900) FOR [date]
GO
ALTER TABLE [dbo].[Damage] ADD  CONSTRAINT [DF_Damage_user]  DEFAULT ('N/A') FOR [user]
GO
ALTER TABLE [dbo].[Damage] ADD  CONSTRAINT [DF_Damage_time]  DEFAULT ('00:00:00') FOR [time]
GO
ALTER TABLE [dbo].[Damage] ADD  CONSTRAINT [DF_Damage_Remark]  DEFAULT (N'N/A') FOR [Remark]
GO
ALTER TABLE [dbo].[Damage] ADD  CONSTRAINT [DF_Damage_Type]  DEFAULT (0) FOR [Type]
GO
ALTER TABLE [dbo].[DamageTra] ADD  CONSTRAINT [DF_DamageTra_no]  DEFAULT (0) FOR [no]
GO
ALTER TABLE [dbo].[DamageTra] ADD  CONSTRAINT [DF_DamageTra_code]  DEFAULT (N'N/A') FOR [code]
GO
ALTER TABLE [dbo].[DamageTra] ADD  CONSTRAINT [DF_DamageTra_Cost]  DEFAULT (0) FOR [Cost]
GO
ALTER TABLE [dbo].[DamageTra] ADD  CONSTRAINT [DF_DamageTra_qty]  DEFAULT (0) FOR [qty]
GO
ALTER TABLE [dbo].[DamageTra] ADD  CONSTRAINT [DF_DamageTra_Reference]  DEFAULT ('N/A') FOR [Reference]
GO
ALTER TABLE [dbo].[DamageTra] ADD  CONSTRAINT [DF_DamageTra_ClaimRef]  DEFAULT ('N/A') FOR [ClaimRef]
GO
ALTER TABLE [dbo].[DamageTra] ADD  CONSTRAINT [DF_DamageTra_ClaimQty]  DEFAULT (0) FOR [ClaimQty]
GO
ALTER TABLE [dbo].[DamageTra] ADD  CONSTRAINT [DF_DamageTra_ClaimDate]  DEFAULT (1 / 1 / 1900) FOR [ClaimDate]
GO
ALTER TABLE [dbo].[DamageTra] ADD  CONSTRAINT [DF_DamageTra_CreditNote]  DEFAULT (N'N/A') FOR [CreditNote]
GO
ALTER TABLE [dbo].[DamageTra] ADD  CONSTRAINT [DF_DamageTra_CreditAmount]  DEFAULT (0) FOR [CreditAmount]
GO
ALTER TABLE [dbo].[Discount] ADD  CONSTRAINT [DF_Discount_from]  DEFAULT (0) FOR [from]
GO
ALTER TABLE [dbo].[Discount] ADD  CONSTRAINT [DF_Discount_to]  DEFAULT (0) FOR [to]
GO
ALTER TABLE [dbo].[Discount] ADD  CONSTRAINT [DF_Discount_rate]  DEFAULT (0) FOR [rate]
GO
ALTER TABLE [dbo].[Discount] ADD  CONSTRAINT [DF_Discount_type]  DEFAULT (0) FOR [type]
GO
ALTER TABLE [dbo].[Discount] ADD  CONSTRAINT [DF_Discount_type1]  DEFAULT (0) FOR [type1]
GO
ALTER TABLE [dbo].[DiscountItems] ADD  CONSTRAINT [DF_DiscointItems_CODE]  DEFAULT (N'N/A') FOR [CODE]
GO
ALTER TABLE [dbo].[DiscountItems] ADD  CONSTRAINT [DF_DiscointItems_QTY]  DEFAULT (0) FOR [QTY]
GO
ALTER TABLE [dbo].[DiscountItems] ADD  CONSTRAINT [DF_DiscountItems_QTY1]  DEFAULT (0) FOR [QTY1]
GO
ALTER TABLE [dbo].[DiscountItems] ADD  CONSTRAINT [DF_DiscountItems_TYPE]  DEFAULT (0) FOR [TYPE]
GO
ALTER TABLE [dbo].[DiscountItems] ADD  CONSTRAINT [DF_DiscointItems_DISCOUNT]  DEFAULT (0) FOR [DISCOUNT]
GO
ALTER TABLE [dbo].[DiscountPrice] ADD  CONSTRAINT [DF_DiscountPrice_RoundValue]  DEFAULT (0) FOR [RoundValue]
GO
ALTER TABLE [dbo].[DiscountPrice] ADD  CONSTRAINT [DF_DiscountPrice_RoundDirection]  DEFAULT (0) FOR [RoundDirection]
GO
ALTER TABLE [dbo].[DocNumber] ADD  CONSTRAINT [DF_DocNumber_DocId]  DEFAULT (N'N/A') FOR [DocId]
GO
ALTER TABLE [dbo].[DocNumber] ADD  CONSTRAINT [DF_DocNumber_DocNo]  DEFAULT (0) FOR [DocNo]
GO
ALTER TABLE [dbo].[Document] ADD  CONSTRAINT [DF_rs_Document_Ref]  DEFAULT ('n/a') FOR [Ref]
GO
ALTER TABLE [dbo].[Document] ADD  CONSTRAINT [DF_rs_Document_Doc]  DEFAULT (0) FOR [Doc]
GO
ALTER TABLE [dbo].[Document] ADD  CONSTRAINT [DF_Document_Type]  DEFAULT (1) FOR [Type]
GO
ALTER TABLE [dbo].[EmplJobAlloca] ADD  CONSTRAINT [DF_EmplJobAlloca_code]  DEFAULT (N'n/a') FOR [code]
GO
ALTER TABLE [dbo].[EmplJobAlloca] ADD  CONSTRAINT [DF_EmplJobAlloca_description]  DEFAULT (N'n/a') FOR [description]
GO
ALTER TABLE [dbo].[EmplJobAlloca] ADD  CONSTRAINT [DF_EmplJobAlloca_SellingRate]  DEFAULT (0) FOR [SellingRate]
GO
ALTER TABLE [dbo].[EmplJobAlloca] ADD  CONSTRAINT [DF_EmplJobAlloca_discount]  DEFAULT (0) FOR [discount]
GO
ALTER TABLE [dbo].[EmplJobAlloca] ADD  CONSTRAINT [DF_EmplJobAlloca_discount1]  DEFAULT (0) FOR [discount1]
GO
ALTER TABLE [dbo].[EmplJobAlloca] ADD  CONSTRAINT [DF_EmplJobAlloca_discount2Type]  DEFAULT (0) FOR [discount2Type]
GO
ALTER TABLE [dbo].[EmplJobAlloca] ADD  CONSTRAINT [DF_EmplJobAlloca_qty]  DEFAULT (0) FOR [qty]
GO
ALTER TABLE [dbo].[EmplJobAlloca] ADD  CONSTRAINT [DF_EmplJobAlloca_value]  DEFAULT (0) FOR [value]
GO
ALTER TABLE [dbo].[EmplJobAlloca] ADD  CONSTRAINT [DF_EmplJobAlloca_type]  DEFAULT (0) FOR [type]
GO
ALTER TABLE [dbo].[EmplJobAlloca] ADD  CONSTRAINT [DF_EmplJobAlloca_grnRate]  DEFAULT (0) FOR [grnRate]
GO
ALTER TABLE [dbo].[EmplJobAlloca] ADD  CONSTRAINT [DF_EmplJobAlloca_return]  DEFAULT (0) FOR [return]
GO
ALTER TABLE [dbo].[EmplJobAlloca] ADD  CONSTRAINT [DF_EmplJobAlloca_lock]  DEFAULT (0) FOR [lock]
GO
ALTER TABLE [dbo].[EmplJobAlloca] ADD  CONSTRAINT [DF_EmplJobAlloca_couponNo]  DEFAULT (0) FOR [couponNo]
GO
ALTER TABLE [dbo].[EmplJobAlloca] ADD  CONSTRAINT [DF_EmplJobAlloca_tradate]  DEFAULT (1 / 1 / 1900) FOR [trdate]
GO
ALTER TABLE [dbo].[EmplJobAlloca] ADD  CONSTRAINT [DF_EmplJobAlloca_Rate]  DEFAULT (0) FOR [Rate]
GO
ALTER TABLE [dbo].[EmplJobAlloca] ADD  CONSTRAINT [DF_EmplJobAlloca_cusWaranty]  DEFAULT (0) FOR [cusWaranty]
GO
ALTER TABLE [dbo].[EmplJobAlloca] ADD  CONSTRAINT [DF_EmplJobAlloca_Worker]  DEFAULT ('N/A') FOR [Worker]
GO
ALTER TABLE [dbo].[EmplJobAlloca] ADD  CONSTRAINT [DF_EmplJobAlloca_Worker3]  DEFAULT (0) FOR [WorkerAmt]
GO
ALTER TABLE [dbo].[estimate] ADD  CONSTRAINT [DF_estimate_cuscode]  DEFAULT (N'n/a') FOR [cuscode]
GO
ALTER TABLE [dbo].[estimate] ADD  CONSTRAINT [DF_estimate_date]  DEFAULT (1 / 1 / 1900) FOR [date]
GO
ALTER TABLE [dbo].[estimate] ADD  CONSTRAINT [DF_estimate_time]  DEFAULT (N'00:00') FOR [time]
GO
ALTER TABLE [dbo].[estimate] ADD  CONSTRAINT [DF_estimate_cusname]  DEFAULT (N'n/a') FOR [cusname]
GO
ALTER TABLE [dbo].[estimate] ADD  CONSTRAINT [DF_estimate_regcus]  DEFAULT (0) FOR [regcus]
GO
ALTER TABLE [dbo].[estimate] ADD  CONSTRAINT [DF_estimate_remark]  DEFAULT (N'N/A') FOR [remark]
GO
ALTER TABLE [dbo].[estimate] ADD  CONSTRAINT [DF_estimate_Type]  DEFAULT (0) FOR [Type]
GO
ALTER TABLE [dbo].[estimate] ADD  CONSTRAINT [DF_estimate_InsCom]  DEFAULT (N'N/A') FOR [InsCom]
GO
ALTER TABLE [dbo].[esttra] ADD  CONSTRAINT [DF_esttra_code]  DEFAULT (N'n/a') FOR [code]
GO
ALTER TABLE [dbo].[esttra] ADD  CONSTRAINT [DF_esttra_type]  DEFAULT (0) FOR [type]
GO
ALTER TABLE [dbo].[esttra] ADD  CONSTRAINT [DF_esttra_SellingRate]  DEFAULT (0) FOR [SellingRate]
GO
ALTER TABLE [dbo].[esttra] ADD  CONSTRAINT [DF_esttra_discount]  DEFAULT (0) FOR [discount]
GO
ALTER TABLE [dbo].[esttra] ADD  CONSTRAINT [DF_esttra_description]  DEFAULT (N'n/a') FOR [description]
GO
ALTER TABLE [dbo].[esttra] ADD  CONSTRAINT [DF_esttra_group]  DEFAULT (0) FOR [group]
GO
ALTER TABLE [dbo].[esttra] ADD  CONSTRAINT [DF_esttra_FixCharges]  DEFAULT (0) FOR [FixCharges]
GO
ALTER TABLE [dbo].[esttra] ADD  CONSTRAINT [DF_esttra_Approved]  DEFAULT (0) FOR [Approved]
GO
ALTER TABLE [dbo].[esttra] ADD  CONSTRAINT [DF_esttra_OrgSel]  DEFAULT (0) FOR [OrgSel]
GO
ALTER TABLE [dbo].[Expiary] ADD  CONSTRAINT [DF_Expiry_date]  DEFAULT (1 / 1 / 1900) FOR [date]
GO
ALTER TABLE [dbo].[Expiary] ADD  CONSTRAINT [DF_Expiry_supplier]  DEFAULT (N'N/A') FOR [supplier]
GO
ALTER TABLE [dbo].[Expiary] ADD  CONSTRAINT [DF_Expiry_time]  DEFAULT (N'00:00:00') FOR [time]
GO
ALTER TABLE [dbo].[Expiary] ADD  CONSTRAINT [DF_Expiry_grnvalue]  DEFAULT (0) FOR [expvalue]
GO
ALTER TABLE [dbo].[Expiary] ADD  CONSTRAINT [DF_Expiry_setvalue]  DEFAULT (0) FOR [setvalue]
GO
ALTER TABLE [dbo].[Expiary] ADD  CONSTRAINT [DF_Expiry_returnvalue]  DEFAULT (0) FOR [returnvalue]
GO
ALTER TABLE [dbo].[ExpiaryTra] ADD  CONSTRAINT [DF_ExpiryTra_no]  DEFAULT (0) FOR [no]
GO
ALTER TABLE [dbo].[ExpiaryTra] ADD  CONSTRAINT [DF_ExpiryTra_code]  DEFAULT (N'N/A') FOR [code]
GO
ALTER TABLE [dbo].[ExpiaryTra] ADD  CONSTRAINT [DF_ExpiryTra_qty]  DEFAULT (0) FOR [qty]
GO
ALTER TABLE [dbo].[ExpiaryTra] ADD  CONSTRAINT [DF_ExpiaryTra_cost]  DEFAULT (0) FOR [cost]
GO
ALTER TABLE [dbo].[ExpiaryTra] ADD  CONSTRAINT [DF_ExpiryTra_rate]  DEFAULT (0) FOR [rate]
GO
ALTER TABLE [dbo].[ExpiaryTra] ADD  CONSTRAINT [DF_ExpiaryTra_discount]  DEFAULT (0) FOR [discount]
GO
ALTER TABLE [dbo].[ExpiaryTra] ADD  CONSTRAINT [DF_ExpiryTra_tqty]  DEFAULT (0) FOR [rqty]
GO
ALTER TABLE [dbo].[ExpiaryTra] ADD  CONSTRAINT [DF_ExpiryTra_value]  DEFAULT (0) FOR [value]
GO
ALTER TABLE [dbo].[FreeIssue] ADD  CONSTRAINT [DF_FreeIssue_cuscode]  DEFAULT (N'N/A') FOR [cuscode]
GO
ALTER TABLE [dbo].[FreeIssue] ADD  CONSTRAINT [DF_FreeIssue_date]  DEFAULT (1 / 1 / 1900) FOR [date]
GO
ALTER TABLE [dbo].[FreeIssue] ADD  CONSTRAINT [DF_FreeIssue_value]  DEFAULT (0) FOR [value]
GO
ALTER TABLE [dbo].[FreeIssue] ADD  CONSTRAINT [DF_FreeIssue_cusname]  DEFAULT (N'N/A') FOR [cusname]
GO
ALTER TABLE [dbo].[FreeIssue] ADD  CONSTRAINT [DF_FreeIssue_paid]  DEFAULT (0) FOR [paid]
GO
ALTER TABLE [dbo].[FreeIssue] ADD  CONSTRAINT [DF_FreeIssue_regcus]  DEFAULT (0) FOR [regcus]
GO
ALTER TABLE [dbo].[FreeIssue] ADD  CONSTRAINT [DF_FreeIssue_systemref]  DEFAULT (N'N/A') FOR [systemref]
GO
ALTER TABLE [dbo].[FreeIssue] ADD  CONSTRAINT [DF_FreeIssue_lock]  DEFAULT (0) FOR [lock]
GO
ALTER TABLE [dbo].[FreeIssue] ADD  CONSTRAINT [DF_FreeIssue_paidby]  DEFAULT (0) FOR [paidby]
GO
ALTER TABLE [dbo].[FreeIssue] ADD  CONSTRAINT [DF_FreeIssue_user]  DEFAULT ('N/A') FOR [user]
GO
ALTER TABLE [dbo].[FreeIssue] ADD  CONSTRAINT [DF_FreeIssue_jobsheet]  DEFAULT (0) FOR [jobsheet]
GO
ALTER TABLE [dbo].[FreeIssue] ADD  CONSTRAINT [DF_FreeIssue_Remark]  DEFAULT (N'N/A') FOR [Remark]
GO
ALTER TABLE [dbo].[FreeIssue] ADD  CONSTRAINT [DF_FreeIssue_Type]  DEFAULT (0) FOR [Type]
GO
ALTER TABLE [dbo].[FreeIssueTra] ADD  CONSTRAINT [DF_FreeIssueTra_no]  DEFAULT (0) FOR [no]
GO
ALTER TABLE [dbo].[FreeIssueTra] ADD  CONSTRAINT [DF_FreeIssueTra_code]  DEFAULT (N'N/A') FOR [code]
GO
ALTER TABLE [dbo].[FreeIssueTra] ADD  CONSTRAINT [DF_FreeIssueTra_description]  DEFAULT (N'N/A') FOR [description]
GO
ALTER TABLE [dbo].[FreeIssueTra] ADD  CONSTRAINT [DF_FreeIssueTra_SellingRate]  DEFAULT (0) FOR [SellingRate]
GO
ALTER TABLE [dbo].[FreeIssueTra] ADD  CONSTRAINT [DF_FreeIssueTra_discount]  DEFAULT (0) FOR [discount]
GO
ALTER TABLE [dbo].[FreeIssueTra] ADD  CONSTRAINT [DF_FreeIssueTra_discount1]  DEFAULT (0) FOR [discount1]
GO
ALTER TABLE [dbo].[FreeIssueTra] ADD  CONSTRAINT [DF_FreeIssueTra_qty]  DEFAULT (0) FOR [qty]
GO
ALTER TABLE [dbo].[FreeIssueTra] ADD  CONSTRAINT [DF_FreeIssueTra_value]  DEFAULT (0) FOR [value]
GO
ALTER TABLE [dbo].[FreeIssueTra] ADD  CONSTRAINT [DF_FreeIssueTra_type]  DEFAULT (0) FOR [type]
GO
ALTER TABLE [dbo].[FreeIssueTra] ADD  CONSTRAINT [DF_FreeIssueTra_grnRate]  DEFAULT (0) FOR [grnRate]
GO
ALTER TABLE [dbo].[FreeIssueTra] ADD  CONSTRAINT [DF_FreeIssueTra_return]  DEFAULT (0) FOR [return]
GO
ALTER TABLE [dbo].[FreeIssueTra] ADD  CONSTRAINT [DF_FreeIssueTra_lock]  DEFAULT (0) FOR [lock]
GO
ALTER TABLE [dbo].[FreeIssueTra] ADD  CONSTRAINT [DF_FreeIssueTra_couponNo]  DEFAULT (0) FOR [couponNo]
GO
ALTER TABLE [dbo].[FreeIssueTra] ADD  CONSTRAINT [DF_FreeIssueTra_trdate]  DEFAULT (1 / 1 / 1900) FOR [trdate]
GO
ALTER TABLE [dbo].[FreeIssueTra] ADD  CONSTRAINT [DF_FreeIssueTra_ClaimRef]  DEFAULT ('N/A') FOR [ClaimRef]
GO
ALTER TABLE [dbo].[FreeIssueTra] ADD  CONSTRAINT [DF_FreeIssueTra_ClaimQty]  DEFAULT (0) FOR [ClaimQty]
GO
ALTER TABLE [dbo].[Generic] ADD  CONSTRAINT [DF_Generic_Code]  DEFAULT (N'N/A') FOR [Code]
GO
ALTER TABLE [dbo].[Generic] ADD  CONSTRAINT [DF_Generic_Description]  DEFAULT (N'N/A') FOR [Description]
GO
ALTER TABLE [dbo].[Generic] ADD  CONSTRAINT [DF_Generic_Id]  DEFAULT (0) FOR [Id]
GO
ALTER TABLE [dbo].[gren] ADD  CONSTRAINT [DF_gren_date]  DEFAULT (1 / 1 / 1900) FOR [date]
GO
ALTER TABLE [dbo].[gren] ADD  CONSTRAINT [DF_gren_grnno]  DEFAULT (0) FOR [grnno]
GO
ALTER TABLE [dbo].[gren] ADD  CONSTRAINT [DF_gren_time]  DEFAULT (N'00:00') FOR [time]
GO
ALTER TABLE [dbo].[grentra] ADD  CONSTRAINT [DF_grentra_code]  DEFAULT (N'n/a') FOR [code]
GO
ALTER TABLE [dbo].[grentra] ADD  CONSTRAINT [DF_grentra_grnqty]  DEFAULT (0) FOR [grnqty]
GO
ALTER TABLE [dbo].[grentra] ADD  CONSTRAINT [DF_grentra_rate]  DEFAULT (0) FOR [rate]
GO
ALTER TABLE [dbo].[grentra] ADD  CONSTRAINT [DF_grentra_discount]  DEFAULT (0) FOR [discount]
GO
ALTER TABLE [dbo].[grentra] ADD  CONSTRAINT [DF_grentra_value]  DEFAULT (0) FOR [value]
GO
ALTER TABLE [dbo].[grentra] ADD  CONSTRAINT [DF_grentra_traqty]  DEFAULT (0) FOR [traqty]
GO
ALTER TABLE [dbo].[grn] ADD  CONSTRAINT [DF_grn_date]  DEFAULT (1 / 1 / 1900) FOR [date]
GO
ALTER TABLE [dbo].[grn] ADD  CONSTRAINT [DF_grn_supplier]  DEFAULT (N'n/a') FOR [supplier]
GO
ALTER TABLE [dbo].[grn] ADD  CONSTRAINT [DF_grn_paidby]  DEFAULT (0) FOR [paidby]
GO
ALTER TABLE [dbo].[grn] ADD  CONSTRAINT [DF_grn_invoice]  DEFAULT (0) FOR [invoice]
GO
ALTER TABLE [dbo].[grn] ADD  CONSTRAINT [DF_grn_time]  DEFAULT (N'00:00') FOR [time]
GO
ALTER TABLE [dbo].[grn] ADD  CONSTRAINT [DF_grn_grnvalue]  DEFAULT (0) FOR [grnvalue]
GO
ALTER TABLE [dbo].[grn] ADD  CONSTRAINT [DF_grn_setvalue]  DEFAULT (0) FOR [setvalue]
GO
ALTER TABLE [dbo].[grn] ADD  CONSTRAINT [DF_grn_returnvalue]  DEFAULT (0) FOR [returnvalue]
GO
ALTER TABLE [dbo].[grn] ADD  CONSTRAINT [DF_grn_MasterPO]  DEFAULT (N'N/A') FOR [MasterPO]
GO
ALTER TABLE [dbo].[grn] ADD  CONSTRAINT [DF_grn_User]  DEFAULT (N'N/A') FOR [UserCode]
GO
ALTER TABLE [dbo].[grntra] ADD  CONSTRAINT [DF_grntra_no]  DEFAULT (0) FOR [no]
GO
ALTER TABLE [dbo].[grntra] ADD  CONSTRAINT [DF_grntra_code]  DEFAULT (N'n/a') FOR [code]
GO
ALTER TABLE [dbo].[grntra] ADD  CONSTRAINT [DF_grntra_qty]  DEFAULT (0) FOR [qty]
GO
ALTER TABLE [dbo].[grntra] ADD  CONSTRAINT [DF_grntra_rate]  DEFAULT (0) FOR [rate]
GO
ALTER TABLE [dbo].[grntra] ADD  CONSTRAINT [DF_grntra_tqty]  DEFAULT (0) FOR [tqty]
GO
ALTER TABLE [dbo].[grntra] ADD  CONSTRAINT [DF_grntra_TVAL]  DEFAULT (0) FOR [TVAL]
GO
ALTER TABLE [dbo].[grntra] ADD  CONSTRAINT [DF_grntra_iqty]  DEFAULT (0) FOR [iqty]
GO
ALTER TABLE [dbo].[grntra] ADD  CONSTRAINT [DF_grntra_bqty]  DEFAULT (0) FOR [bqty]
GO
ALTER TABLE [dbo].[grntra] ADD  CONSTRAINT [DF_grntra_discount]  DEFAULT (0) FOR [discount]
GO
ALTER TABLE [dbo].[grntra] ADD  CONSTRAINT [DF_grntra_value]  DEFAULT (0) FOR [value]
GO
ALTER TABLE [dbo].[GroupDetails] ADD  CONSTRAINT [DF_GroupDetails_ItemCode]  DEFAULT (N'n/a') FOR [ItemCode]
GO
ALTER TABLE [dbo].[GroupDetails] ADD  CONSTRAINT [DF_GroupDetails_rate]  DEFAULT (0) FOR [rate]
GO
ALTER TABLE [dbo].[GroupTrans] ADD  CONSTRAINT [DF_GroupTrans_code]  DEFAULT (N'n/a') FOR [code]
GO
ALTER TABLE [dbo].[GroupTrans] ADD  CONSTRAINT [DF_GroupTrans_qty]  DEFAULT (0) FOR [qty]
GO
ALTER TABLE [dbo].[GroupTrans] ADD  CONSTRAINT [DF_GroupTrans_SellingRate]  DEFAULT (0) FOR [SellingRate]
GO
ALTER TABLE [dbo].[GroupTrans] ADD  CONSTRAINT [DF_GroupTrans_discount]  DEFAULT (0) FOR [discount]
GO
ALTER TABLE [dbo].[GroupTrans] ADD  CONSTRAINT [DF_GroupTrans_value]  DEFAULT (0) FOR [value]
GO
ALTER TABLE [dbo].[GroupTrans] ADD  CONSTRAINT [DF_GroupTrans_groupcode]  DEFAULT (0) FOR [groupcode]
GO
ALTER TABLE [dbo].[GroupTrans] ADD  CONSTRAINT [DF_GroupTrans_no2]  DEFAULT (0) FOR [no2]
GO
ALTER TABLE [dbo].[gtn] ADD  CONSTRAINT [DF_gtn_cuscode]  DEFAULT (N'n/a') FOR [cuscode]
GO
ALTER TABLE [dbo].[gtn] ADD  CONSTRAINT [DF_gtn_date]  DEFAULT (1 / 1 / 1900) FOR [date]
GO
ALTER TABLE [dbo].[gtn] ADD  CONSTRAINT [DF_gtn_value]  DEFAULT (0) FOR [value]
GO
ALTER TABLE [dbo].[gtn] ADD  CONSTRAINT [DF_gtn_cusname]  DEFAULT (N'n/a') FOR [cusname]
GO
ALTER TABLE [dbo].[gtn] ADD  CONSTRAINT [DF_gtn_paid]  DEFAULT (0) FOR [paid]
GO
ALTER TABLE [dbo].[gtn] ADD  CONSTRAINT [DF_gtn_regcus]  DEFAULT (0) FOR [regcus]
GO
ALTER TABLE [dbo].[gtn] ADD  CONSTRAINT [DF_gtn_systemref]  DEFAULT (0) FOR [systemref]
GO
ALTER TABLE [dbo].[gtn] ADD  CONSTRAINT [DF_gtn_lock]  DEFAULT (0) FOR [lock]
GO
ALTER TABLE [dbo].[gtn] ADD  CONSTRAINT [DF_gtn_paidby]  DEFAULT (0) FOR [paidby]
GO
ALTER TABLE [dbo].[gtn] ADD  CONSTRAINT [DF_gtn_user]  DEFAULT ('n/a') FOR [user]
GO
ALTER TABLE [dbo].[gtnSerial] ADD  CONSTRAINT [DF_gtnSerial_date]  DEFAULT (1 / 1 / 1900) FOR [date]
GO
ALTER TABLE [dbo].[gtnSerial] ADD  CONSTRAINT [DF_gtnSerial_SystemRef]  DEFAULT (N'N/A') FOR [SystemRef]
GO
ALTER TABLE [dbo].[gtnSerialTrans] ADD  CONSTRAINT [DF_gtnSerialTrans_no]  DEFAULT (0) FOR [no]
GO
ALTER TABLE [dbo].[gtnSerialTrans] ADD  CONSTRAINT [DF_gtnSerialTrans_code]  DEFAULT (N'n/a') FOR [code]
GO
ALTER TABLE [dbo].[gtnSerialTrans] ADD  CONSTRAINT [DF_gtnSerialTrans_Qty]  DEFAULT (0) FOR [Qty]
GO
ALTER TABLE [dbo].[gtnSerialTrans] ADD  CONSTRAINT [DF_gtnSerialTrans_QtyRtn]  DEFAULT (0) FOR [QtyRtn]
GO
ALTER TABLE [dbo].[gtntra] ADD  CONSTRAINT [DF_gtntra_no]  DEFAULT (0) FOR [no]
GO
ALTER TABLE [dbo].[gtntra] ADD  CONSTRAINT [DF_gtntra_code]  DEFAULT (N'n/a') FOR [code]
GO
ALTER TABLE [dbo].[gtntra] ADD  CONSTRAINT [DF_gtntra_description]  DEFAULT (N'n/a') FOR [description]
GO
ALTER TABLE [dbo].[gtntra] ADD  CONSTRAINT [DF_gtntra_SellingRate]  DEFAULT (0) FOR [SellingRate]
GO
ALTER TABLE [dbo].[gtntra] ADD  CONSTRAINT [DF_gtntra_discount]  DEFAULT (0) FOR [discount]
GO
ALTER TABLE [dbo].[gtntra] ADD  CONSTRAINT [DF_gtntra_discount1]  DEFAULT (0) FOR [discount1]
GO
ALTER TABLE [dbo].[gtntra] ADD  CONSTRAINT [DF_gtntra_qty]  DEFAULT (0) FOR [qty]
GO
ALTER TABLE [dbo].[gtntra] ADD  CONSTRAINT [DF_gtntra_value]  DEFAULT (0) FOR [value]
GO
ALTER TABLE [dbo].[gtntra] ADD  CONSTRAINT [DF_gtntra_type]  DEFAULT (0) FOR [type]
GO
ALTER TABLE [dbo].[gtntra] ADD  CONSTRAINT [DF_gtntra_grnRate]  DEFAULT (0) FOR [grnRate]
GO
ALTER TABLE [dbo].[gtntra] ADD  CONSTRAINT [DF_gtntra_return]  DEFAULT (0) FOR [return]
GO
ALTER TABLE [dbo].[gtntra] ADD  CONSTRAINT [DF_gtntra_lock]  DEFAULT (0) FOR [lock]
GO
ALTER TABLE [dbo].[gtntra] ADD  CONSTRAINT [DF_gtntra_couponNo]  DEFAULT (0) FOR [couponNo]
GO
ALTER TABLE [dbo].[gtntra] ADD  CONSTRAINT [DF_gtntra_trdate]  DEFAULT (1 / 1 / 1900) FOR [trdate]
GO
ALTER TABLE [dbo].[InsuranceCompany] ADD  CONSTRAINT [DF_InsuranceCompany_code]  DEFAULT (N'N/A') FOR [code]
GO
ALTER TABLE [dbo].[InsuranceCompany] ADD  CONSTRAINT [DF_InsuranceCompany_name]  DEFAULT (N'n/a') FOR [name]
GO
ALTER TABLE [dbo].[InsuranceCompany] ADD  CONSTRAINT [DF_InsuranceCompany_address]  DEFAULT (N'n/a') FOR [address]
GO
ALTER TABLE [dbo].[InsuranceCompany] ADD  CONSTRAINT [DF_InsuranceCompany_telephone]  DEFAULT (N'n/a') FOR [telephone]
GO
ALTER TABLE [dbo].[InsuranceCompany] ADD  CONSTRAINT [DF_InsuranceCompany_telephone1]  DEFAULT (N'n/a') FOR [telephone1]
GO
ALTER TABLE [dbo].[InterChange_Tmp] ADD  CONSTRAINT [DF_InterChange_Tmp_Code]  DEFAULT (N'N/A') FOR [Code]
GO
ALTER TABLE [dbo].[InterChange_Tmp] ADD  CONSTRAINT [DF_InterChange_Tmp_Description]  DEFAULT (N'N/A') FOR [Description]
GO
ALTER TABLE [dbo].[InterChange_Tmp] ADD  CONSTRAINT [DF_InterChange_Tmp_IntChange]  DEFAULT (N'N/A') FOR [IntChange]
GO
ALTER TABLE [dbo].[InterChange_Tmp] ADD  CONSTRAINT [DF_InterChange_Tmp_Replace]  DEFAULT (N'N/A') FOR [Replace]
GO
ALTER TABLE [dbo].[invoice] ADD  CONSTRAINT [DF_invoice_cuscode]  DEFAULT (N'n/a') FOR [cuscode]
GO
ALTER TABLE [dbo].[invoice] ADD  CONSTRAINT [DF_invoice_date]  DEFAULT (1 / 1 / 1900) FOR [date]
GO
ALTER TABLE [dbo].[invoice] ADD  CONSTRAINT [DF_invoice_meter]  DEFAULT (0) FOR [meter]
GO
ALTER TABLE [dbo].[invoice] ADD  CONSTRAINT [DF_invoice_jobdone]  DEFAULT (N'n/a') FOR [jobdone]
GO
ALTER TABLE [dbo].[invoice] ADD  CONSTRAINT [DF_invoice_jobdone1]  DEFAULT (N'n/a') FOR [jobdone1]
GO
ALTER TABLE [dbo].[invoice] ADD  CONSTRAINT [DF_invoice_value]  DEFAULT (0) FOR [value]
GO
ALTER TABLE [dbo].[invoice] ADD  CONSTRAINT [DF_invoice_DiscountTotalBill]  DEFAULT (0) FOR [DiscountTotalBill]
GO
ALTER TABLE [dbo].[invoice] ADD  CONSTRAINT [DF_invoice_cusname]  DEFAULT (N'n/a') FOR [cusname]
GO
ALTER TABLE [dbo].[invoice] ADD  CONSTRAINT [DF_invoice_regcus]  DEFAULT (0) FOR [regcus]
GO
ALTER TABLE [dbo].[invoice] ADD  CONSTRAINT [DF_invoice_paid]  DEFAULT (0) FOR [paid]
GO
ALTER TABLE [dbo].[invoice] ADD  CONSTRAINT [DF_invoice_systemref]  DEFAULT (0) FOR [systemref]
GO
ALTER TABLE [dbo].[invoice] ADD  CONSTRAINT [DF_invoice_jobsheet]  DEFAULT (0) FOR [jobsheet]
GO
ALTER TABLE [dbo].[invoice] ADD  CONSTRAINT [DF_invoice_lock]  DEFAULT (0) FOR [lock]
GO
ALTER TABLE [dbo].[invoice] ADD  CONSTRAINT [DF_invoice_paidby]  DEFAULT (0) FOR [paidby]
GO
ALTER TABLE [dbo].[invoice] ADD  CONSTRAINT [DF_invoice_user]  DEFAULT ('n/a') FOR [user]
GO
ALTER TABLE [dbo].[invoice] ADD  CONSTRAINT [DF_invoice_Remark]  DEFAULT (N'N/A') FOR [Remark]
GO
ALTER TABLE [dbo].[invoice] ADD  CONSTRAINT [DF_invoice_SetDiscount]  DEFAULT (0) FOR [SetDiscount]
GO
ALTER TABLE [dbo].[invoice] ADD  CONSTRAINT [DF_invoice_InvType]  DEFAULT (0) FOR [InvType]
GO
ALTER TABLE [dbo].[invoice] ADD  CONSTRAINT [DF_invoice_Computer]  DEFAULT (N'N/A') FOR [Computer]
GO
ALTER TABLE [dbo].[invoice] ADD  CONSTRAINT [DF_invoice_CashRec]  DEFAULT (0) FOR [CashRec]
GO
ALTER TABLE [dbo].[invoice] ADD  CONSTRAINT [DF_invoice_PrintCopy]  DEFAULT ((-1)) FOR [PrintCopy]
GO
ALTER TABLE [dbo].[invoice] ADD  CONSTRAINT [DF_invoice_MasterPO]  DEFAULT ('N/A') FOR [MasterPO]
GO
ALTER TABLE [dbo].[invoice] ADD  CONSTRAINT [DF_invoice_CusPO]  DEFAULT ('N/A') FOR [CusPO]
GO
ALTER TABLE [dbo].[invoice] ADD  CONSTRAINT [DF_invoice_InvMode]  DEFAULT (0) FOR [InvMode]
GO
ALTER TABLE [dbo].[invoice] ADD  CONSTRAINT [DF_invoice_Completed]  DEFAULT (0) FOR [Completed]
GO
ALTER TABLE [dbo].[InvoiceNotes] ADD  CONSTRAINT [DF_InvoiceNotes_Remark]  DEFAULT (N'N/A') FOR [Remark]
GO
ALTER TABLE [dbo].[invoiceTmp] ADD  CONSTRAINT [DF_invoiceTmp_cuscode]  DEFAULT (N'n/a') FOR [cuscode]
GO
ALTER TABLE [dbo].[invoiceTmp] ADD  CONSTRAINT [DF_invoiceTmp_date]  DEFAULT (1 / 1 / 1900) FOR [date]
GO
ALTER TABLE [dbo].[invoiceTmp] ADD  CONSTRAINT [DF_invoiceTmp_meter]  DEFAULT (0) FOR [meter]
GO
ALTER TABLE [dbo].[invoiceTmp] ADD  CONSTRAINT [DF_invoiceTmp_jobdone]  DEFAULT (N'n/a') FOR [jobdone]
GO
ALTER TABLE [dbo].[invoiceTmp] ADD  CONSTRAINT [DF_invoiceTmp_jobdone1]  DEFAULT (N'n/a') FOR [jobdone1]
GO
ALTER TABLE [dbo].[invoiceTmp] ADD  CONSTRAINT [DF_invoiceTmp_value]  DEFAULT (0) FOR [value]
GO
ALTER TABLE [dbo].[invoiceTmp] ADD  CONSTRAINT [DF_invoiceTmp_DiscountTotalBill]  DEFAULT (0) FOR [DiscountTotalBill]
GO
ALTER TABLE [dbo].[invoiceTmp] ADD  CONSTRAINT [DF_invoiceTmp_cusname]  DEFAULT (N'n/a') FOR [cusname]
GO
ALTER TABLE [dbo].[invoiceTmp] ADD  CONSTRAINT [DF_invoiceTmp_regcus]  DEFAULT (0) FOR [regcus]
GO
ALTER TABLE [dbo].[invoiceTmp] ADD  CONSTRAINT [DF_invoiceTmp_paid]  DEFAULT (0) FOR [paid]
GO
ALTER TABLE [dbo].[invoiceTmp] ADD  CONSTRAINT [DF_invoiceTmp_systemref]  DEFAULT (0) FOR [systemref]
GO
ALTER TABLE [dbo].[invoiceTmp] ADD  CONSTRAINT [DF_invoiceTmp_jobsheet]  DEFAULT (0) FOR [jobsheet]
GO
ALTER TABLE [dbo].[invoiceTmp] ADD  CONSTRAINT [DF_invoiceTmp_lock]  DEFAULT (0) FOR [lock]
GO
ALTER TABLE [dbo].[invoiceTmp] ADD  CONSTRAINT [DF_invoiceTmp_paidby]  DEFAULT (0) FOR [paidby]
GO
ALTER TABLE [dbo].[invoiceTmp] ADD  CONSTRAINT [DF_invoiceTmp_user]  DEFAULT ('n/a') FOR [user]
GO
ALTER TABLE [dbo].[invoiceTmp] ADD  CONSTRAINT [DF_invoiceTmp_Remark]  DEFAULT (N'N/A') FOR [Remark]
GO
ALTER TABLE [dbo].[invoiceTmp] ADD  CONSTRAINT [DF_invoiceTmp_SetDiscount]  DEFAULT (0) FOR [SetDiscount]
GO
ALTER TABLE [dbo].[invoiceTmp] ADD  CONSTRAINT [DF_invoiceTmp_InvType]  DEFAULT (0) FOR [InvType]
GO
ALTER TABLE [dbo].[invoiceTmp] ADD  CONSTRAINT [DF_invoiceTmp_Computer]  DEFAULT (N'N/A') FOR [Computer]
GO
ALTER TABLE [dbo].[invoiceTmp] ADD  CONSTRAINT [DF_invoiceTmp_CashRec]  DEFAULT (0) FOR [CashRec]
GO
ALTER TABLE [dbo].[invoiceTmp] ADD  CONSTRAINT [DF_invoiceTmp_PrintCopy]  DEFAULT ((-1)) FOR [PrintCopy]
GO
ALTER TABLE [dbo].[invoiceTmp] ADD  CONSTRAINT [DF_invoiceTmp_MasterPO]  DEFAULT ('N/A') FOR [MasterPO]
GO
ALTER TABLE [dbo].[invoiceTmp] ADD  CONSTRAINT [DF_invoiceTmp_CusPO]  DEFAULT ('N/A') FOR [CusPO]
GO
ALTER TABLE [dbo].[invoiceTmp] ADD  CONSTRAINT [DF_invoiceTmp_InvMode]  DEFAULT (0) FOR [InvMode]
GO
ALTER TABLE [dbo].[InvReturn] ADD  CONSTRAINT [DF_InvReturn_Date]  DEFAULT (1 / 1 / 1900) FOR [Date]
GO
ALTER TABLE [dbo].[InvReturn] ADD  CONSTRAINT [DF_InvReturn_Customer]  DEFAULT (N'N/A') FOR [Customer]
GO
ALTER TABLE [dbo].[InvReturn] ADD  CONSTRAINT [DF_InvReturn_Code]  DEFAULT (N'N/A') FOR [Code]
GO
ALTER TABLE [dbo].[InvReturn] ADD  CONSTRAINT [DF_InvReturn_Type]  DEFAULT (0) FOR [Type]
GO
ALTER TABLE [dbo].[InvReturn] ADD  CONSTRAINT [DF_InvReturn_CodeDamage]  DEFAULT (N'N/A') FOR [CodeDamage]
GO
ALTER TABLE [dbo].[InvReturn] ADD  CONSTRAINT [DF_InvReturn_Qty]  DEFAULT (0) FOR [Qty]
GO
ALTER TABLE [dbo].[InvReturn] ADD  CONSTRAINT [DF_InvReturn_Rate]  DEFAULT (0) FOR [Rate]
GO
ALTER TABLE [dbo].[InvReturn] ADD  CONSTRAINT [DF_InvReturn_Cost]  DEFAULT (0) FOR [Cost]
GO
ALTER TABLE [dbo].[InvReturn] ADD  CONSTRAINT [DF_InvReturn_Remark]  DEFAULT (N'N/A') FOR [Remark]
GO
ALTER TABLE [dbo].[InvReturn] ADD  CONSTRAINT [DF_InvReturn_Time]  DEFAULT ('00:00:00') FOR [Time]
GO
ALTER TABLE [dbo].[InvReturn] ADD  CONSTRAINT [DF_InvReturn_Active]  DEFAULT (0) FOR [Active]
GO
ALTER TABLE [dbo].[InvReturn] ADD  CONSTRAINT [DF_InvReturn_GroupId]  DEFAULT (0) FOR [GroupId]
GO
ALTER TABLE [dbo].[InvReturn] ADD  CONSTRAINT [DF_InvReturn_InvTraId]  DEFAULT (0) FOR [InvTraId]
GO
ALTER TABLE [dbo].[InvReturn] ADD  CONSTRAINT [DF_InvReturn_SupCode]  DEFAULT (N'N/A') FOR [SupCode]
GO
ALTER TABLE [dbo].[InvReturn] ADD  CONSTRAINT [DF_InvReturn_SupRtnNo]  DEFAULT (0) FOR [SupRtnNo]
GO
ALTER TABLE [dbo].[InvReturn] ADD  CONSTRAINT [DF_InvReturn_SerialNo]  DEFAULT (N'N/A') FOR [SerialNo]
GO
ALTER TABLE [dbo].[invtra] ADD  CONSTRAINT [DF_invtra_code]  DEFAULT (N'n/a') FOR [code]
GO
ALTER TABLE [dbo].[invtra] ADD  CONSTRAINT [DF_invtra_description]  DEFAULT (N'n/a') FOR [description]
GO
ALTER TABLE [dbo].[invtra] ADD  CONSTRAINT [DF_invtra_SellingRate]  DEFAULT (0) FOR [SellingRate]
GO
ALTER TABLE [dbo].[invtra] ADD  CONSTRAINT [DF_invtra_discount]  DEFAULT (0) FOR [discount]
GO
ALTER TABLE [dbo].[invtra] ADD  CONSTRAINT [DF_invtra_discount1]  DEFAULT (0) FOR [discount1]
GO
ALTER TABLE [dbo].[invtra] ADD  CONSTRAINT [DF_invtra_discount2]  DEFAULT (0) FOR [discount2]
GO
ALTER TABLE [dbo].[invtra] ADD  CONSTRAINT [DF_invtra_discount2Type]  DEFAULT (0) FOR [discount2Type]
GO
ALTER TABLE [dbo].[invtra] ADD  CONSTRAINT [DF_invtra_qty]  DEFAULT (0) FOR [qty]
GO
ALTER TABLE [dbo].[invtra] ADD  CONSTRAINT [DF_invtra_value]  DEFAULT (0) FOR [value]
GO
ALTER TABLE [dbo].[invtra] ADD  CONSTRAINT [DF_invtra_type]  DEFAULT (0) FOR [type]
GO
ALTER TABLE [dbo].[invtra] ADD  CONSTRAINT [DF_invtra_grnRate]  DEFAULT (0) FOR [grnRate]
GO
ALTER TABLE [dbo].[invtra] ADD  CONSTRAINT [DF_invtra_return]  DEFAULT (0) FOR [return]
GO
ALTER TABLE [dbo].[invtra] ADD  CONSTRAINT [DF_invtra_lock]  DEFAULT (0) FOR [lock]
GO
ALTER TABLE [dbo].[invtra] ADD  CONSTRAINT [DF_invtra_couponNo]  DEFAULT (0) FOR [couponNo]
GO
ALTER TABLE [dbo].[invtra] ADD  CONSTRAINT [DF_invtra_tradate]  DEFAULT (1 / 1 / 1900) FOR [trdate]
GO
ALTER TABLE [dbo].[invtra] ADD  CONSTRAINT [DF_invtra_Rate]  DEFAULT (0) FOR [Rate]
GO
ALTER TABLE [dbo].[invtra] ADD  CONSTRAINT [DF_invtra_cusWaranty]  DEFAULT (0) FOR [cusWaranty]
GO
ALTER TABLE [dbo].[invtra] ADD  CONSTRAINT [DF_invtra_Worker]  DEFAULT ('N/A') FOR [Worker]
GO
ALTER TABLE [dbo].[invtra] ADD  CONSTRAINT [DF_invtra_Worker1]  DEFAULT ('N/A') FOR [Worker1]
GO
ALTER TABLE [dbo].[invtra] ADD  CONSTRAINT [DF_invtra_Worker2]  DEFAULT ('N/A') FOR [Worker2]
GO
ALTER TABLE [dbo].[invtra] ADD  CONSTRAINT [DF_invtra_Worker3]  DEFAULT (0) FOR [WorkerAmt]
GO
ALTER TABLE [dbo].[invtra] ADD  CONSTRAINT [DF_invtra_Worker3_1]  DEFAULT (0) FOR [WorkerAmt1]
GO
ALTER TABLE [dbo].[invtra] ADD  CONSTRAINT [DF_invtra_Worker3_2]  DEFAULT (0) FOR [WorkerAmt2]
GO
ALTER TABLE [dbo].[invtra] ADD  CONSTRAINT [DF_invtra_EntryType]  DEFAULT (0) FOR [EntryType]
GO
ALTER TABLE [dbo].[invtra] ADD  CONSTRAINT [DF_invtra_GroupCode]  DEFAULT (N'N/A') FOR [GroupCode]
GO
ALTER TABLE [dbo].[invtra] ADD  CONSTRAINT [DF_invtra_BOXNO]  DEFAULT ('N/A') FOR [BOXNO]
GO
ALTER TABLE [dbo].[invtra] ADD  CONSTRAINT [DF_invtra_RONO]  DEFAULT ('N/A') FOR [RONO]
GO
ALTER TABLE [dbo].[invtra] ADD  CONSTRAINT [DF_invtra_MACHINENO]  DEFAULT ('N/A') FOR [MACHINENO]
GO
ALTER TABLE [dbo].[invtra] ADD  CONSTRAINT [DF_invtra_TANKNO]  DEFAULT ('N/A') FOR [TANKNO]
GO
ALTER TABLE [dbo].[invtra] ADD  CONSTRAINT [DF_invtra_Deleted]  DEFAULT (0) FOR [Completed]
GO
ALTER TABLE [dbo].[invtra] ADD  CONSTRAINT [DF_invtra_Incentive]  DEFAULT (0) FOR [Incentive]
GO
ALTER TABLE [dbo].[invtra] ADD  CONSTRAINT [DF_invtra_FreeIssue]  DEFAULT (0) FOR [FreeIssue]
GO
ALTER TABLE [dbo].[invtra] ADD  CONSTRAINT [DF_invtra_RecDate]  DEFAULT (1 / 1 / 1900) FOR [RecDate]
GO
ALTER TABLE [dbo].[invtraTmp] ADD  CONSTRAINT [DF_invtraTmp_no]  DEFAULT (0) FOR [no]
GO
ALTER TABLE [dbo].[invtraTmp] ADD  CONSTRAINT [invtra_code]  DEFAULT (N'n/a') FOR [code]
GO
ALTER TABLE [dbo].[invtraTmp] ADD  CONSTRAINT [invtra_description]  DEFAULT (N'n/a') FOR [description]
GO
ALTER TABLE [dbo].[invtraTmp] ADD  CONSTRAINT [invtra_SellingRate]  DEFAULT (0) FOR [SellingRate]
GO
ALTER TABLE [dbo].[invtraTmp] ADD  CONSTRAINT [invtra_discount]  DEFAULT (0) FOR [discount]
GO
ALTER TABLE [dbo].[invtraTmp] ADD  CONSTRAINT [invtra_discount1]  DEFAULT (0) FOR [discount1]
GO
ALTER TABLE [dbo].[invtraTmp] ADD  CONSTRAINT [invtra_discount2Type]  DEFAULT (0) FOR [discount2Type]
GO
ALTER TABLE [dbo].[invtraTmp] ADD  CONSTRAINT [invtra_qty]  DEFAULT (0) FOR [qty]
GO
ALTER TABLE [dbo].[invtraTmp] ADD  CONSTRAINT [invtra_value]  DEFAULT (0) FOR [value]
GO
ALTER TABLE [dbo].[invtraTmp] ADD  CONSTRAINT [invtra_type]  DEFAULT (0) FOR [type]
GO
ALTER TABLE [dbo].[invtraTmp] ADD  CONSTRAINT [invtra_grnRate]  DEFAULT (0) FOR [grnRate]
GO
ALTER TABLE [dbo].[invtraTmp] ADD  CONSTRAINT [invtra_return]  DEFAULT (0) FOR [return]
GO
ALTER TABLE [dbo].[invtraTmp] ADD  CONSTRAINT [invtra_lock]  DEFAULT (0) FOR [lock]
GO
ALTER TABLE [dbo].[invtraTmp] ADD  CONSTRAINT [invtra_couponNo]  DEFAULT (0) FOR [couponNo]
GO
ALTER TABLE [dbo].[invtraTmp] ADD  CONSTRAINT [invtra_tradate]  DEFAULT (1 / 1 / 1900) FOR [trdate]
GO
ALTER TABLE [dbo].[invtraTmp] ADD  CONSTRAINT [DF_invtraTmp_Rate]  DEFAULT (0) FOR [Rate]
GO
ALTER TABLE [dbo].[invtraTmp] ADD  CONSTRAINT [DF_invtraTmp_cusWaranty]  DEFAULT (0) FOR [cusWaranty]
GO
ALTER TABLE [dbo].[invtraTmp] ADD  CONSTRAINT [DF_invtraTmp_Worker]  DEFAULT ('N/A') FOR [Worker]
GO
ALTER TABLE [dbo].[invtraTmp] ADD  CONSTRAINT [DF_invtraTmp_Worker1]  DEFAULT ('N/A') FOR [Worker1]
GO
ALTER TABLE [dbo].[invtraTmp] ADD  CONSTRAINT [DF_invtraTmp_Worker2]  DEFAULT ('N/A') FOR [Worker2]
GO
ALTER TABLE [dbo].[invtraTmp] ADD  CONSTRAINT [DF_invtraTmp_WorkerAmt]  DEFAULT (0) FOR [WorkerAmt]
GO
ALTER TABLE [dbo].[invtraTmp] ADD  CONSTRAINT [DF_invtraTmp_WorkerAmt1]  DEFAULT (0) FOR [WorkerAmt1]
GO
ALTER TABLE [dbo].[invtraTmp] ADD  CONSTRAINT [DF_invtraTmp_WorkerAmt2]  DEFAULT (0) FOR [WorkerAmt2]
GO
ALTER TABLE [dbo].[invtraTmp] ADD  CONSTRAINT [DF_invtraTmp_EntryType]  DEFAULT (0) FOR [EntryType]
GO
ALTER TABLE [dbo].[invtraTmp] ADD  CONSTRAINT [DF_invtraTmp_GroupCode]  DEFAULT (N'N/A') FOR [GroupCode]
GO
ALTER TABLE [dbo].[invtraTmp] ADD  CONSTRAINT [DF_invtraTmp_BOXNO]  DEFAULT (N'N/A') FOR [BOXNO]
GO
ALTER TABLE [dbo].[invtraTmp] ADD  CONSTRAINT [DF_invtraTmp_RONO]  DEFAULT (N'N/A') FOR [RONO]
GO
ALTER TABLE [dbo].[invtraTmp] ADD  CONSTRAINT [DF_invtraTmp_MACHINENO]  DEFAULT (N'N/A') FOR [MACHINENO]
GO
ALTER TABLE [dbo].[invtraTmp] ADD  CONSTRAINT [DF_invtraTmp_TANKNO]  DEFAULT (N'N/A') FOR [TANKNO]
GO
ALTER TABLE [dbo].[ItemSupplier] ADD  CONSTRAINT [DF_ItemSupplier_Code]  DEFAULT (N'N/A') FOR [Code]
GO
ALTER TABLE [dbo].[ItemSupplier] ADD  CONSTRAINT [DF_ItemSupplier_SuppCode]  DEFAULT (N'N/A') FOR [SuppCode]
GO
ALTER TABLE [dbo].[JobGroups] ADD  CONSTRAINT [DF_JobGroups_JG]  DEFAULT (N'N/A') FOR [JG]
GO
ALTER TABLE [dbo].[JobGroups] ADD  CONSTRAINT [DF_JobGroups_DESCRPTION]  DEFAULT (N'N/A') FOR [DESCRPTION]
GO
ALTER TABLE [dbo].[JobGroups] ADD  CONSTRAINT [DF_JobGroups_CODE]  DEFAULT (N'N/A') FOR [CODE]
GO
ALTER TABLE [dbo].[JobGroups] ADD  CONSTRAINT [DF_JobGroups_QTY]  DEFAULT (0) FOR [QTY]
GO
ALTER TABLE [dbo].[JobGroups] ADD  CONSTRAINT [DF_JobGroups_DISCOUNT]  DEFAULT (0) FOR [DISCOUNT]
GO
ALTER TABLE [dbo].[JobGroups] ADD  CONSTRAINT [DF_JobGroups_TYPE]  DEFAULT (0) FOR [TYPE]
GO
ALTER TABLE [dbo].[JobHeader] ADD  CONSTRAINT [DF_JobHeader_Date]  DEFAULT (1 / 1 / 1900) FOR [Date]
GO
ALTER TABLE [dbo].[JobHeader] ADD  CONSTRAINT [DF_JobHeader_Name]  DEFAULT (N'N/A') FOR [Name]
GO
ALTER TABLE [dbo].[JobHeader] ADD  CONSTRAINT [DF_JobHeader_Address]  DEFAULT (N'N/A') FOR [Address]
GO
ALTER TABLE [dbo].[JobHeader] ADD  CONSTRAINT [DF_JobHeader_Telephone]  DEFAULT (N'N/A') FOR [Telephone]
GO
ALTER TABLE [dbo].[JobHeader] ADD  CONSTRAINT [DF_JobHeader_Completed]  DEFAULT (0) FOR [Completed]
GO
ALTER TABLE [dbo].[JobHeader] ADD  CONSTRAINT [DF_JobHeader_CusCode]  DEFAULT (N'N/A') FOR [CusCode]
GO
ALTER TABLE [dbo].[JobTrans] ADD  CONSTRAINT [DF_JobTrans_JobNo]  DEFAULT (0) FOR [JobNo]
GO
ALTER TABLE [dbo].[JobTrans] ADD  CONSTRAINT [DF_JobTrans_Code]  DEFAULT (N'N/A') FOR [Code]
GO
ALTER TABLE [dbo].[JobTrans] ADD  CONSTRAINT [DF_JobTrans_EmplNo]  DEFAULT (N'N/A') FOR [EmplNo]
GO
ALTER TABLE [dbo].[JobTrans] ADD  CONSTRAINT [DF_JobTrans_Status]  DEFAULT (0) FOR [Status]
GO
ALTER TABLE [dbo].[JobTrans] ADD  CONSTRAINT [DF_JobTrans_StatusDate]  DEFAULT (1 / 1 / 1900) FOR [StatusDate]
GO
ALTER TABLE [dbo].[jobtype] ADD  CONSTRAINT [DF_jobtype_description]  DEFAULT (N'n/a') FOR [description]
GO
ALTER TABLE [dbo].[Lable] ADD  CONSTRAINT [DF_Lable_code]  DEFAULT (N'n/a') FOR [CODE]
GO
ALTER TABLE [dbo].[Lable] ADD  CONSTRAINT [DF_Lable_PACKQTY]  DEFAULT (0) FOR [PACKQTY]
GO
ALTER TABLE [dbo].[Lable] ADD  CONSTRAINT [DF_Lable_COST]  DEFAULT (0) FOR [COST]
GO
ALTER TABLE [dbo].[Lable] ADD  CONSTRAINT [DF_Lable_SuppCode]  DEFAULT (N'N/A') FOR [SUPPCODE]
GO
ALTER TABLE [dbo].[Lable] ADD  CONSTRAINT [DF_Lable_GRNDATE]  DEFAULT (1 / 1 / 1900) FOR [GRNDATE]
GO
ALTER TABLE [dbo].[Lable] ADD  CONSTRAINT [DF_Lable_GRNRECAMOUNT]  DEFAULT (0) FOR [GRNRECAMOUNT]
GO
ALTER TABLE [dbo].[location] ADD  CONSTRAINT [DF_location_description]  DEFAULT (N'n/a') FOR [description]
GO
ALTER TABLE [dbo].[LogTrans] ADD  CONSTRAINT [DF_LogTrans_LogDate]  DEFAULT (1 / 1 / 1900) FOR [LogDate]
GO
ALTER TABLE [dbo].[mainlocation] ADD  CONSTRAINT [DF_mainlocation_description]  DEFAULT (N'n/a') FOR [description]
GO
ALTER TABLE [dbo].[menues] ADD  CONSTRAINT [DF_menues_menuname]  DEFAULT (N'n/a') FOR [menuname]
GO
ALTER TABLE [dbo].[Model] ADD  CONSTRAINT [DF_Model_code]  DEFAULT (N'N/A') FOR [code]
GO
ALTER TABLE [dbo].[Model] ADD  CONSTRAINT [DF_Model_description]  DEFAULT (N'N/A') FOR [description]
GO
ALTER TABLE [dbo].[OrderType] ADD  CONSTRAINT [DF_OrderType_OrdTypeCode]  DEFAULT (N'N') FOR [OrdTypeCode]
GO
ALTER TABLE [dbo].[OrderType] ADD  CONSTRAINT [DF_OrderType_OrdTypeDesc]  DEFAULT (N'N/A') FOR [OrdTypeDesc]
GO
ALTER TABLE [dbo].[PackSize] ADD  CONSTRAINT [DF_PackSize_Code]  DEFAULT (N'N/A') FOR [Code]
GO
ALTER TABLE [dbo].[PackSize] ADD  CONSTRAINT [DF_PackSize_description]  DEFAULT (N'N/A') FOR [description]
GO
ALTER TABLE [dbo].[paymentstype] ADD  CONSTRAINT [DF_paymentstype_description]  DEFAULT (N'n/a') FOR [description]
GO
ALTER TABLE [dbo].[paymentstype] ADD  CONSTRAINT [DF_paymentstype_Group]  DEFAULT (N'N/A') FOR [Group]
GO
ALTER TABLE [dbo].[PaymentTypeGroup] ADD  CONSTRAINT [DF_PayemntTypeGroup_Code]  DEFAULT (0) FOR [Code]
GO
ALTER TABLE [dbo].[PaymentTypeGroup] ADD  CONSTRAINT [DF_PayemntTypeGroup_Description]  DEFAULT (N'N/A') FOR [Description]
GO
ALTER TABLE [dbo].[PO] ADD  CONSTRAINT [DF_PO_DateFrom]  DEFAULT (1 / 1 / 1900) FOR [DateFrom]
GO
ALTER TABLE [dbo].[PO] ADD  CONSTRAINT [DF_PO_DateTo]  DEFAULT (1 / 1 / 1900) FOR [DateTo]
GO
ALTER TABLE [dbo].[POCus] ADD  CONSTRAINT [DF_POCus_date]  DEFAULT (1 / 1 / 1900) FOR [date]
GO
ALTER TABLE [dbo].[POCus] ADD  CONSTRAINT [DF_POCus_time]  DEFAULT (N'00:00:00') FOR [time]
GO
ALTER TABLE [dbo].[POCus] ADD  CONSTRAINT [DF_POCus_MainOrder]  DEFAULT (N'N/A') FOR [MainPO]
GO
ALTER TABLE [dbo].[POCus] ADD  CONSTRAINT [DF_POCus_POUpload]  DEFAULT (0) FOR [POUpload]
GO
ALTER TABLE [dbo].[POCus] ADD  CONSTRAINT [DF_POCus_GRNRaised]  DEFAULT (0) FOR [GRNRaised]
GO
ALTER TABLE [dbo].[POCus] ADD  CONSTRAINT [DF_POCus_Type]  DEFAULT ('N') FOR [Type]
GO
ALTER TABLE [dbo].[POCus] ADD  CONSTRAINT [DF_POCus_ShipmentRefNo]  DEFAULT ('N/A') FOR [ShipmentRefNo]
GO
ALTER TABLE [dbo].[POCus] ADD  CONSTRAINT [DF_POCus_OrderDate]  DEFAULT (1 / 1 / 1900) FOR [OrderDate]
GO
ALTER TABLE [dbo].[POCus] ADD  CONSTRAINT [DF_POCus_OrderWeek]  DEFAULT (0) FOR [OrderWeek]
GO
ALTER TABLE [dbo].[POCusTra] ADD  CONSTRAINT [DF_POCusTra_no]  DEFAULT (N'N/A') FOR [MainPO]
GO
ALTER TABLE [dbo].[POCusTra] ADD  CONSTRAINT [DF_POCusTra_CusPO]  DEFAULT (N'N/A') FOR [CusPO]
GO
ALTER TABLE [dbo].[POCusTra] ADD  CONSTRAINT [DF_POCusTra_CusCode]  DEFAULT (N'N/A') FOR [CusCode]
GO
ALTER TABLE [dbo].[POCusTra] ADD  CONSTRAINT [DF_POCusTra_code]  DEFAULT (N'N/A') FOR [Code]
GO
ALTER TABLE [dbo].[POCusTra] ADD  CONSTRAINT [DF_POCusTra_qty]  DEFAULT (0) FOR [Qty]
GO
ALTER TABLE [dbo].[POCusTra] ADD  CONSTRAINT [DF_POCusTra_QtyIssued]  DEFAULT (0) FOR [QtyIssued]
GO
ALTER TABLE [dbo].[POCusTra] ADD  CONSTRAINT [DF_POCusTra_DateTr]  DEFAULT (1 / 1 / 1900) FOR [DateTr]
GO
ALTER TABLE [dbo].[POCusTra] ADD  CONSTRAINT [DF_POCusTra_QtyRec]  DEFAULT (0) FOR [QtyRec]
GO
ALTER TABLE [dbo].[POCusTra] ADD  CONSTRAINT [DF_POCusTra_QtyBckOrder]  DEFAULT (0) FOR [QtyBckOrder]
GO
ALTER TABLE [dbo].[POCusTra] ADD  CONSTRAINT [DF_POCusTra_Completed]  DEFAULT (0) FOR [Completed]
GO
ALTER TABLE [dbo].[POCusTra] ADD  CONSTRAINT [DF_POCusTra_QtyRecT]  DEFAULT (0) FOR [TINQty]
GO
ALTER TABLE [dbo].[POCusTra] ADD  CONSTRAINT [DF_POCusTra_TONumber]  DEFAULT (0) FOR [TINumber]
GO
ALTER TABLE [dbo].[PoTra] ADD  CONSTRAINT [DF_PoTra_no]  DEFAULT (0) FOR [no]
GO
ALTER TABLE [dbo].[PoTra] ADD  CONSTRAINT [DF_PoTra_code]  DEFAULT (N'N/A') FOR [code]
GO
ALTER TABLE [dbo].[PoTra] ADD  CONSTRAINT [DF_PoTra_qty]  DEFAULT (0) FOR [qty]
GO
ALTER TABLE [dbo].[PoTra] ADD  CONSTRAINT [DF_PoTra_supplier]  DEFAULT (N'N/A') FOR [supplier]
GO
ALTER TABLE [dbo].[printers] ADD  CONSTRAINT [DF_printers_Name]  DEFAULT ('n/a') FOR [Name]
GO
ALTER TABLE [dbo].[ProdNote] ADD  CONSTRAINT [DF_ProdNote_PNN]  DEFAULT (0) FOR [PNN]
GO
ALTER TABLE [dbo].[ProdNote] ADD  CONSTRAINT [DF_ProdNote_MainProduct]  DEFAULT (N'N/A') FOR [MainProduct]
GO
ALTER TABLE [dbo].[ProdNote] ADD  CONSTRAINT [DF_ProdNote_MaterialProduct]  DEFAULT (N'N/A') FOR [MaterialProduct]
GO
ALTER TABLE [dbo].[ProdNote] ADD  CONSTRAINT [DF_ProdNote_Qty]  DEFAULT (0) FOR [FIQty]
GO
ALTER TABLE [dbo].[ProdNote] ADD  CONSTRAINT [DF_ProdNote_RMQty]  DEFAULT (0) FOR [RMQty]
GO
ALTER TABLE [dbo].[ProdNote] ADD  CONSTRAINT [DF_ProdNote_BOQQty]  DEFAULT (0) FOR [BOQQty]
GO
ALTER TABLE [dbo].[ProdNote] ADD  CONSTRAINT [DF_ProdNote_Cost]  DEFAULT (0) FOR [Cost]
GO
ALTER TABLE [dbo].[ProdNote] ADD  CONSTRAINT [DF_ProdNote_Type]  DEFAULT (0) FOR [Type]
GO
ALTER TABLE [dbo].[ProdNote] ADD  CONSTRAINT [DF_ProdNote_TransType]  DEFAULT (0) FOR [TransType]
GO
ALTER TABLE [dbo].[ProdNote] ADD  CONSTRAINT [DF_ProdNote_RtnQty]  DEFAULT (0) FOR [RtnQty]
GO
ALTER TABLE [dbo].[ProdNoteHeader] ADD  CONSTRAINT [DF_ProdNoteHeader_Date]  DEFAULT (1 / 1 / 1900) FOR [Date]
GO
ALTER TABLE [dbo].[ProdNoteHeader] ADD  CONSTRAINT [DF_ProdNoteHeader_User]  DEFAULT (N'N/A') FOR [User]
GO
ALTER TABLE [dbo].[ProdNoteHeader] ADD  CONSTRAINT [DF_ProdNoteHeader_Cancel]  DEFAULT (0) FOR [Cancel]
GO
ALTER TABLE [dbo].[SerialNo] ADD  CONSTRAINT [DF_SerialNo_code]  DEFAULT (N'N/A') FOR [code]
GO
ALTER TABLE [dbo].[SerialNo] ADD  CONSTRAINT [DF_SerialNo_SN]  DEFAULT (N'N/A') FOR [SN]
GO
ALTER TABLE [dbo].[ServiceLimit] ADD  CONSTRAINT [DF_ServiceLimit_Limit]  DEFAULT (0) FOR [Limit]
GO
ALTER TABLE [dbo].[ServiceLimit] ADD  CONSTRAINT [DF_ServiceLimit_Code]  DEFAULT ('N/A') FOR [Code]
GO
ALTER TABLE [dbo].[ServiceLimit] ADD  CONSTRAINT [DF_ServiceLimit_type]  DEFAULT (0) FOR [type]
GO
ALTER TABLE [dbo].[ShipmentOrderItems] ADD  CONSTRAINT [DF_ShipmentOrderItems_OrderRef]  DEFAULT (N'N/A') FOR [OrderRef]
GO
ALTER TABLE [dbo].[ShipmentOrderItems] ADD  CONSTRAINT [DF_ShipmentOrderItems_ItemCode]  DEFAULT (N'N/A') FOR [ItemCode]
GO
ALTER TABLE [dbo].[ShipmentOrders] ADD  CONSTRAINT [DF_ShipmentOrders_OrderRef]  DEFAULT (N'N/A') FOR [OrderRef]
GO
ALTER TABLE [dbo].[ShipmentOrders] ADD  CONSTRAINT [DF_ShipmentOrders_CreatedDate]  DEFAULT (1 / 1 / 1900) FOR [CreatedDate]
GO
ALTER TABLE [dbo].[ShipmentOrders] ADD  CONSTRAINT [DF_ShipmentOrders_OrderType]  DEFAULT (N'N') FOR [OrderType]
GO
ALTER TABLE [dbo].[StockAsAt] ADD  CONSTRAINT [DF_StockAsAt_Code]  DEFAULT (N'N/A') FOR [Code]
GO
ALTER TABLE [dbo].[StockAsAt] ADD  CONSTRAINT [DF_StockAsAt_Qty]  DEFAULT (0) FOR [Qty]
GO
ALTER TABLE [dbo].[StockAsAt] ADD  CONSTRAINT [DF_StockAsAt_doc]  DEFAULT ('N/A') FOR [doc]
GO
ALTER TABLE [dbo].[STOCKMASTER] ADD  CONSTRAINT [DF_STOCKMASTER_description]  DEFAULT (N'N/A') FOR [description]
GO
ALTER TABLE [dbo].[STOCKMASTER] ADD  CONSTRAINT [DF_STOCKMASTER_catagory]  DEFAULT (N'N/A') FOR [catagory]
GO
ALTER TABLE [dbo].[STOCKMASTER] ADD  CONSTRAINT [DF_STOCKMASTER_location]  DEFAULT (N'N/A') FOR [location]
GO
ALTER TABLE [dbo].[STOCKMASTER] ADD  CONSTRAINT [DF_STOCKMASTER_reorder]  DEFAULT (0) FOR [reorder]
GO
ALTER TABLE [dbo].[STOCKMASTER] ADD  CONSTRAINT [DF_STOCKMASTER_quantity]  DEFAULT (0) FOR [quantity]
GO
ALTER TABLE [dbo].[STOCKMASTER] ADD  CONSTRAINT [DF_STOCKMASTER_value]  DEFAULT (0) FOR [value]
GO
ALTER TABLE [dbo].[STOCKMASTER] ADD  CONSTRAINT [DF_STOCKMASTER_code]  DEFAULT (N'N/A') FOR [code]
GO
ALTER TABLE [dbo].[STOCKMASTER] ADD  CONSTRAINT [DF_STOCKMASTER_selling]  DEFAULT (0) FOR [selling]
GO
ALTER TABLE [dbo].[STOCKMASTER] ADD  CONSTRAINT [DF_STOCKMASTER_selling1]  DEFAULT (0) FOR [selling1]
GO
ALTER TABLE [dbo].[STOCKMASTER] ADD  CONSTRAINT [DF_STOCKMASTER_selling2]  DEFAULT (0) FOR [selling2]
GO
ALTER TABLE [dbo].[STOCKMASTER] ADD  CONSTRAINT [DF_STOCKMASTER_type]  DEFAULT (0) FOR [type]
GO
ALTER TABLE [dbo].[STOCKMASTER] ADD  CONSTRAINT [DF_STOCKMASTER_bikename]  DEFAULT (N'N/A') FOR [bikename]
GO
ALTER TABLE [dbo].[STOCKMASTER] ADD  CONSTRAINT [DF_STOCKMASTER_bikename1]  DEFAULT (N'N/A') FOR [bikename1]
GO
ALTER TABLE [dbo].[STOCKMASTER] ADD  CONSTRAINT [DF_STOCKMASTER_bikename2]  DEFAULT (N'N/A') FOR [bikename2]
GO
ALTER TABLE [dbo].[STOCKMASTER] ADD  CONSTRAINT [DF_STOCKMASTER_bikename3]  DEFAULT (N'N/A') FOR [bikename3]
GO
ALTER TABLE [dbo].[STOCKMASTER] ADD  CONSTRAINT [DF_STOCKMASTER_loc1qty]  DEFAULT (0) FOR [loc1qty]
GO
ALTER TABLE [dbo].[STOCKMASTER] ADD  CONSTRAINT [DF_STOCKMASTER_loc2qty]  DEFAULT (0) FOR [loc2qty]
GO
ALTER TABLE [dbo].[STOCKMASTER] ADD  CONSTRAINT [DF_STOCKMASTER_loc3qty]  DEFAULT (0) FOR [loc3qty]
GO
ALTER TABLE [dbo].[STOCKMASTER] ADD  CONSTRAINT [DF_STOCKMASTER_loc1val]  DEFAULT (0) FOR [loc1val]
GO
ALTER TABLE [dbo].[STOCKMASTER] ADD  CONSTRAINT [DF_STOCKMASTER_loc2val]  DEFAULT (0) FOR [loc2val]
GO
ALTER TABLE [dbo].[STOCKMASTER] ADD  CONSTRAINT [DF_STOCKMASTER_loc3val]  DEFAULT (0) FOR [loc3val]
GO
ALTER TABLE [dbo].[STOCKMASTER] ADD  CONSTRAINT [DF_STOCKMASTER_loc1loc]  DEFAULT (0) FOR [loc1loc]
GO
ALTER TABLE [dbo].[STOCKMASTER] ADD  CONSTRAINT [DF_STOCKMASTER_loc2loc]  DEFAULT (N'N/A') FOR [loc2loc]
GO
ALTER TABLE [dbo].[STOCKMASTER] ADD  CONSTRAINT [DF_STOCKMASTER_loc3loc]  DEFAULT (N'N/A') FOR [loc3loc]
GO
ALTER TABLE [dbo].[STOCKMASTER] ADD  CONSTRAINT [DF_STOCKMASTER_oldprice]  DEFAULT (0) FOR [oldprice]
GO
ALTER TABLE [dbo].[STOCKMASTER] ADD  CONSTRAINT [DF_STOCKMASTER_supcode]  DEFAULT (N'N/A') FOR [supcode]
GO
ALTER TABLE [dbo].[STOCKMASTER] ADD  CONSTRAINT [DF_STOCKMASTER_barcode]  DEFAULT (N'N/A') FOR [barcode]
GO
ALTER TABLE [dbo].[STOCKMASTER] ADD  CONSTRAINT [DF_STOCKMASTER_gencode]  DEFAULT (N'N/A') FOR [gencode]
GO
ALTER TABLE [dbo].[STOCKMASTER] ADD  CONSTRAINT [DF_STOCKMASTER_suppcode]  DEFAULT (N'N/A') FOR [suppcode]
GO
ALTER TABLE [dbo].[STOCKMASTER] ADD  CONSTRAINT [DF_STOCKMASTER_CatId]  DEFAULT (0) FOR [CatId]
GO
ALTER TABLE [dbo].[STOCKMASTER] ADD  CONSTRAINT [DF_STOCKMASTER_CatRef]  DEFAULT (0) FOR [CatRef]
GO
ALTER TABLE [dbo].[STOCKMASTER] ADD  CONSTRAINT [DF_STOCKMASTER_ProductGroup]  DEFAULT (0) FOR [ProductGroup]
GO
ALTER TABLE [dbo].[STOCKMASTER] ADD  CONSTRAINT [DF_STOCKMASTER_discount]  DEFAULT (0) FOR [discount]
GO
ALTER TABLE [dbo].[STOCKMASTER] ADD  CONSTRAINT [DF_STOCKMASTER_ReqQty1]  DEFAULT (0) FOR [ReqQty1]
GO
ALTER TABLE [dbo].[STOCKMASTER] ADD  CONSTRAINT [DF_STOCKMASTER_ReqQty2]  DEFAULT (0) FOR [ReqQty2]
GO
ALTER TABLE [dbo].[STOCKMASTER] ADD  CONSTRAINT [DF_STOCKMASTER_AltLoc]  DEFAULT (N'N/A') FOR [AltLoc]
GO
ALTER TABLE [dbo].[STOCKMASTER] ADD  CONSTRAINT [DF_STOCKMASTER_RoundOff]  DEFAULT (0) FOR [RoundOff]
GO
ALTER TABLE [dbo].[STOCKMASTER] ADD  CONSTRAINT [DF_STOCKMASTER_ItmCostChange]  DEFAULT (0) FOR [ItmCostChange]
GO
ALTER TABLE [dbo].[STOCKMASTER] ADD  CONSTRAINT [DF_STOCKMASTER_ItmType]  DEFAULT (0) FOR [ItmType]
GO
ALTER TABLE [dbo].[STOCKMASTER] ADD  CONSTRAINT [DF_STOCKMASTER_lstStkTake]  DEFAULT (1 / 1 / 1900) FOR [lstStkTake]
GO
ALTER TABLE [dbo].[STOCKMASTER] ADD  CONSTRAINT [DF_STOCKMASTER_MaxQty]  DEFAULT (0) FOR [MaxQty]
GO
ALTER TABLE [dbo].[STOCKMASTER] ADD  CONSTRAINT [DF_STOCKMASTER_PackSize]  DEFAULT (N'N/A') FOR [PackSize]
GO
ALTER TABLE [dbo].[STOCKMASTER] ADD  CONSTRAINT [DF_STOCKMASTER_NameSinhala]  DEFAULT (N'N/A') FOR [NameSinhala]
GO
ALTER TABLE [dbo].[STOCKMASTER] ADD  CONSTRAINT [DF_STOCKMASTER_MasterPack]  DEFAULT (0) FOR [MasterPack]
GO
ALTER TABLE [dbo].[STOCKMASTER] ADD  CONSTRAINT [DF_STOCKMASTER_Note]  DEFAULT (N'N/A') FOR [Note]
GO
ALTER TABLE [dbo].[STOCKMASTER] ADD  CONSTRAINT [DF_STOCKMASTER_Remark]  DEFAULT (N'N/A') FOR [Remark]
GO
ALTER TABLE [dbo].[STOCKMASTER] ADD  CONSTRAINT [DF_STOCKMASTER_Brand]  DEFAULT (N'N/A') FOR [Brand]
GO
ALTER TABLE [dbo].[STOCKMASTER] ADD  CONSTRAINT [DF_STOCKMASTER_Generic]  DEFAULT (N'N/A') FOR [Generic]
GO
ALTER TABLE [dbo].[STOCKMASTER] ADD  CONSTRAINT [DF_STOCKMASTER_RoundDirection]  DEFAULT (0) FOR [RoundDirection]
GO
ALTER TABLE [dbo].[STOCKMASTER] ADD  CONSTRAINT [DF_STOCKMASTER_DiscountRs]  DEFAULT (0) FOR [DiscountRs]
GO
ALTER TABLE [dbo].[STOCKMASTER] ADD  CONSTRAINT [DF_STOCKMASTER_Color]  DEFAULT (0) FOR [Color]
GO
ALTER TABLE [dbo].[STOCKMASTER] ADD  CONSTRAINT [DF_STOCKMASTER_ColorRemark]  DEFAULT (N'N/A') FOR [ColorRemark]
GO
ALTER TABLE [dbo].[STOCKMASTER] ADD  CONSTRAINT [DF_STOCKMASTER_LstGrnPrice]  DEFAULT (0) FOR [LstGrnPrice]
GO
ALTER TABLE [dbo].[STOCKMASTER] ADD  CONSTRAINT [DF_STOCKMASTER_LstGrnNo]  DEFAULT (0) FOR [LstGrnNo]
GO
ALTER TABLE [dbo].[STOCKMASTER] ADD  CONSTRAINT [DF_STOCKMASTER_LstGrnDate]  DEFAULT (1 / 1 / 1900) FOR [LstGrnDate]
GO
ALTER TABLE [dbo].[STOCKMASTER] ADD  CONSTRAINT [DF_STOCKMASTER_LstGrnQty]  DEFAULT (0) FOR [LstGrnQty]
GO
ALTER TABLE [dbo].[STOCKMASTER] ADD  CONSTRAINT [DF_STOCKMASTER_LstInvNo]  DEFAULT (0) FOR [LstInvNo]
GO
ALTER TABLE [dbo].[STOCKMASTER] ADD  CONSTRAINT [DF_STOCKMASTER_LstInvDate]  DEFAULT (1 / 1 / 1900) FOR [LstInvDate]
GO
ALTER TABLE [dbo].[STOCKMASTER] ADD  CONSTRAINT [DF_STOCKMASTER_LstInvQty]  DEFAULT (0) FOR [LstInvQty]
GO
ALTER TABLE [dbo].[STOCKMASTER] ADD  CONSTRAINT [DF_STOCKMASTER_CusWarranty]  DEFAULT (0) FOR [CusWarranty]
GO
ALTER TABLE [dbo].[STOCKMASTER] ADD  CONSTRAINT [DF_STOCKMASTER_SupWarranty]  DEFAULT (0) FOR [SupWarranty]
GO
ALTER TABLE [dbo].[STOCKMASTER] ADD  CONSTRAINT [DF_STOCKMASTER_Stk0PO]  DEFAULT (0) FOR [Stk0PO]
GO
ALTER TABLE [dbo].[STOCKMASTER] ADD  CONSTRAINT [DF_STOCKMASTER_Subcatagory]  DEFAULT (N'N/A') FOR [Subcatagory]
GO
ALTER TABLE [dbo].[STOCKMASTER] ADD  CONSTRAINT [DF_STOCKMASTER_RoundOffApply]  DEFAULT (0) FOR [RoundOffApply]
GO
ALTER TABLE [dbo].[STOCKMASTER] ADD  CONSTRAINT [DF_STOCKMASTER_BulkItem]  DEFAULT (0) FOR [BulkItem]
GO
ALTER TABLE [dbo].[STOCKMASTER] ADD  CONSTRAINT [DF_STOCKMASTER_MPCost]  DEFAULT (0) FOR [MPCost]
GO
ALTER TABLE [dbo].[STOCKMASTER] ADD  CONSTRAINT [DF_STOCKMASTER_Status]  DEFAULT ('Y') FOR [Status]
GO
ALTER TABLE [dbo].[STOCKMASTER] ADD  CONSTRAINT [DF_STOCKMASTER_Status1]  DEFAULT ('N') FOR [Status1]
GO
ALTER TABLE [dbo].[STOCKMASTER] ADD  CONSTRAINT [DF_STOCKMASTER_PriceUpdateDate]  DEFAULT (1 / 1 / 1900) FOR [PriceUpdateDate]
GO
ALTER TABLE [dbo].[STOCKMASTER] ADD  CONSTRAINT [DF_STOCKMASTER_ReOrderQty]  DEFAULT (0) FOR [ReOrderQty]
GO
ALTER TABLE [dbo].[STOCKMASTER] ADD  CONSTRAINT [DF_STOCKMASTER_RLEDate]  DEFAULT (1 / 1 / 1900) FOR [RLEDate]
GO
ALTER TABLE [dbo].[STOCKMASTER] ADD  CONSTRAINT [DF_STOCKMASTER_LinkCompany]  DEFAULT ('N/A') FOR [LinkCompany]
GO
ALTER TABLE [dbo].[STOCKMASTER] ADD  CONSTRAINT [DF_STOCKMASTER_ChangeProductGroup]  DEFAULT (0) FOR [ChangeProductGroup]
GO
ALTER TABLE [dbo].[STOCKMASTER] ADD  CONSTRAINT [DF_STOCKMASTER_CanInvBelowCost]  DEFAULT (0) FOR [CanInvBelowCost]
GO
ALTER TABLE [dbo].[STOCKMASTER] ADD  CONSTRAINT [DF_STOCKMASTER_ProductLine]  DEFAULT (N'N/A') FOR [ProductLine]
GO
ALTER TABLE [dbo].[STOCKMASTER] ADD  CONSTRAINT [DF_STOCKMASTER_DecimalNotAllow]  DEFAULT (0) FOR [DecimalNotAllow]
GO
ALTER TABLE [dbo].[STOCKMASTER] ADD  CONSTRAINT [DF_STOCKMASTER_Incentive]  DEFAULT (0) FOR [Incentive]
GO
ALTER TABLE [dbo].[STOCKMASTER] ADD  CONSTRAINT [DF_STOCKMASTER_FreeIssueQty]  DEFAULT (0) FOR [FreeIssueQty]
GO
ALTER TABLE [dbo].[StockSerialNo] ADD  CONSTRAINT [DF_StockSerialNo_Grn]  DEFAULT (0) FOR [Grn]
GO
ALTER TABLE [dbo].[StockSerialNo] ADD  CONSTRAINT [DF_StockSerialNo_Code]  DEFAULT (N'N/A') FOR [Code]
GO
ALTER TABLE [dbo].[StockSerialNo] ADD  CONSTRAINT [DF_StockSerialNo_SerialNo]  DEFAULT (N'N/A') FOR [SerialNo]
GO
ALTER TABLE [dbo].[StockSerialNo] ADD  CONSTRAINT [DF_StockSerialNo_DPMCOInvDate]  DEFAULT (1 / 1 / 1900) FOR [DPMCOInvDate]
GO
ALTER TABLE [dbo].[StockSerialNo] ADD  CONSTRAINT [DF_StockSerialNo_InvNo]  DEFAULT (0) FOR [InvNo]
GO
ALTER TABLE [dbo].[StockSerialNo] ADD  CONSTRAINT [DF_StockSerialNo_GTNNo]  DEFAULT (0) FOR [GTNNo]
GO
ALTER TABLE [dbo].[StockSerialNo] ADD  CONSTRAINT [DF_StockSerialNo_GTNNo1]  DEFAULT (0) FOR [GRENo]
GO
ALTER TABLE [dbo].[StockSerialNo] ADD  CONSTRAINT [DF_StockSerialNo_GRENo1]  DEFAULT (0) FOR [CRTNNo]
GO
ALTER TABLE [dbo].[StockSerialNo] ADD  CONSTRAINT [DF_StockSerialNo_Status]  DEFAULT (0) FOR [Status]
GO
ALTER TABLE [dbo].[StockSerialNo] ADD  CONSTRAINT [DF_StockSerialNo_PrimarySN]  DEFAULT (N'N/A') FOR [PrimarySN]
GO
ALTER TABLE [dbo].[StockSerialNo] ADD  CONSTRAINT [DF_StockSerialNo_Telephone]  DEFAULT (N'N/A') FOR [CusTelephone]
GO
ALTER TABLE [dbo].[StockSerialNo] ADD  CONSTRAINT [DF_StockSerialNo_VehicleModle]  DEFAULT (N'N/A') FOR [VehicleModle]
GO
ALTER TABLE [dbo].[StockSerialNo] ADD  CONSTRAINT [DF_StockSerialNo_VehicleNo]  DEFAULT (N'N/A') FOR [VehicleNo]
GO
ALTER TABLE [dbo].[StockSerialNo] ADD  CONSTRAINT [DF_StockSerialNo_InvDate]  DEFAULT (1 / 1 / 1900) FOR [CusInvDate]
GO
ALTER TABLE [dbo].[StockSerialNo] ADD  CONSTRAINT [DF_StockSerialNo_Mileage]  DEFAULT (N'N/A') FOR [Mileage]
GO
ALTER TABLE [dbo].[StockSerialNo] ADD  CONSTRAINT [DF_StockSerialNo_WarrantyExpDate]  DEFAULT (1 / 1 / 1900) FOR [WarrantyExpDate]
GO
ALTER TABLE [dbo].[StockSerialNo] ADD  CONSTRAINT [DF_StockSerialNo_Uploaded]  DEFAULT (0) FOR [UploadedWarrantyCard]
GO
ALTER TABLE [dbo].[StockSerialNo] ADD  CONSTRAINT [DF_StockSerialNo_UploadedWarranty]  DEFAULT (0) FOR [UploadedWarranty]
GO
ALTER TABLE [dbo].[StockSerialNo] ADD  CONSTRAINT [DF_StockSerialNo_WarrantyExpDate1]  DEFAULT (1 / 1 / 1900) FOR [WarrantyClaimDate]
GO
ALTER TABLE [dbo].[StockSerialNo] ADD  CONSTRAINT [DF_StockSerialNo_WarrantyMode]  DEFAULT (0) FOR [WarrantyClaimMode]
GO
ALTER TABLE [dbo].[StockSerialNo] ADD  CONSTRAINT [DF_StockSerialNo_UploadSerial]  DEFAULT (0) FOR [UploadSerial]
GO
ALTER TABLE [dbo].[StockSerialNo] ADD  CONSTRAINT [DF_StockSerialNo_UploadSales]  DEFAULT (0) FOR [UploadSales]
GO
ALTER TABLE [dbo].[SubCatagory] ADD  CONSTRAINT [DF_SubCatagory_code]  DEFAULT (N'N/A') FOR [code]
GO
ALTER TABLE [dbo].[SubCatagory] ADD  CONSTRAINT [DF_SubCatagory_description]  DEFAULT (N'N/A') FOR [description]
GO
ALTER TABLE [dbo].[SubCatagory] ADD  CONSTRAINT [DF_SubCatagory_discount]  DEFAULT (0) FOR [discount]
GO
ALTER TABLE [dbo].[suplier] ADD  CONSTRAINT [DF_suplier_name]  DEFAULT (N'n/a') FOR [name]
GO
ALTER TABLE [dbo].[suplier] ADD  CONSTRAINT [DF_suplier_address]  DEFAULT (N'n/a') FOR [address]
GO
ALTER TABLE [dbo].[suplier] ADD  CONSTRAINT [DF_suplier_telephone]  DEFAULT (N'n/a') FOR [telephone]
GO
ALTER TABLE [dbo].[suplier] ADD  CONSTRAINT [DF_suplier_telephone1]  DEFAULT (N'n/a') FOR [telephone1]
GO
ALTER TABLE [dbo].[TmpInvoice] ADD  CONSTRAINT [DF_Tmpinvoice_cuscode]  DEFAULT (N'n/a') FOR [cuscode]
GO
ALTER TABLE [dbo].[TmpInvoice] ADD  CONSTRAINT [DF_Tmpinvoice_date]  DEFAULT (1 / 1 / 1900) FOR [date]
GO
ALTER TABLE [dbo].[TmpInvoice] ADD  CONSTRAINT [DF_Tmpinvoice_meter]  DEFAULT (0) FOR [meter]
GO
ALTER TABLE [dbo].[TmpInvoice] ADD  CONSTRAINT [DF_Tmpinvoice_jobdone]  DEFAULT (N'n/a') FOR [jobdone]
GO
ALTER TABLE [dbo].[TmpInvoice] ADD  CONSTRAINT [DF_Tmpinvoice_value]  DEFAULT (0) FOR [value]
GO
ALTER TABLE [dbo].[TmpInvoice] ADD  CONSTRAINT [DF_Tmpinvoice_cusname]  DEFAULT (N'n/a') FOR [cusname]
GO
ALTER TABLE [dbo].[TmpInvoice] ADD  CONSTRAINT [DF_Tmpinvoice_regcus]  DEFAULT (0) FOR [regcus]
GO
ALTER TABLE [dbo].[TmpInvoice] ADD  CONSTRAINT [DF_Tmpinvoice_paid]  DEFAULT (0) FOR [paid]
GO
ALTER TABLE [dbo].[TmpInvoice] ADD  CONSTRAINT [DF_Tmpinvoice_systemref]  DEFAULT (0) FOR [systemref]
GO
ALTER TABLE [dbo].[TmpInvoice] ADD  CONSTRAINT [DF_Tmpinvoice_jobsheet]  DEFAULT (0) FOR [jobsheet]
GO
ALTER TABLE [dbo].[TmpInvoice] ADD  CONSTRAINT [DF_Tmpinvoice_lock]  DEFAULT (0) FOR [lock]
GO
ALTER TABLE [dbo].[TmpInvoice] ADD  CONSTRAINT [DF_Tmpinvoice_paidby]  DEFAULT (0) FOR [paidby]
GO
ALTER TABLE [dbo].[TmpInvoice] ADD  CONSTRAINT [DF_Tmpinvoice_user]  DEFAULT ('n/a') FOR [user]
GO
ALTER TABLE [dbo].[TmpInvoice] ADD  CONSTRAINT [DF_Tmpinvoice_Remark]  DEFAULT (N'N/A') FOR [Remark]
GO
ALTER TABLE [dbo].[TmpInvoice] ADD  CONSTRAINT [DF_Tmpinvoice_SetDiscount]  DEFAULT (0) FOR [SetDiscount]
GO
ALTER TABLE [dbo].[TmpInvoice] ADD  CONSTRAINT [DF_Tmpinvoice_InvType]  DEFAULT (0) FOR [InvType]
GO
ALTER TABLE [dbo].[TmpInvoice] ADD  CONSTRAINT [DF_Tmpinvoice_Computer]  DEFAULT (N'N/A') FOR [Computer]
GO
ALTER TABLE [dbo].[TmpInvoice] ADD  CONSTRAINT [DF_Tmpinvoice_CashRec]  DEFAULT (0) FOR [CashRec]
GO
ALTER TABLE [dbo].[TmpInvTra] ADD  CONSTRAINT [DF_TmpInvTra_no]  DEFAULT (0) FOR [no]
GO
ALTER TABLE [dbo].[TmpInvTra] ADD  CONSTRAINT [DF_TmpInvTra_code]  DEFAULT (N'n/a') FOR [code]
GO
ALTER TABLE [dbo].[TmpInvTra] ADD  CONSTRAINT [DF_TmpInvTra_description]  DEFAULT (N'n/a') FOR [description]
GO
ALTER TABLE [dbo].[TmpInvTra] ADD  CONSTRAINT [DF_TmpInvTra_SellingRate]  DEFAULT (0) FOR [SellingRate]
GO
ALTER TABLE [dbo].[TmpInvTra] ADD  CONSTRAINT [DF_TmpInvTra_discount]  DEFAULT (0) FOR [discount]
GO
ALTER TABLE [dbo].[TmpInvTra] ADD  CONSTRAINT [DF_TmpInvTra_discount1]  DEFAULT (0) FOR [discount1]
GO
ALTER TABLE [dbo].[TmpInvTra] ADD  CONSTRAINT [DF_TmpInvTra_discount2Type]  DEFAULT (0) FOR [discount2Type]
GO
ALTER TABLE [dbo].[TmpInvTra] ADD  CONSTRAINT [DF_TmpInvTra_qty]  DEFAULT (0) FOR [qty]
GO
ALTER TABLE [dbo].[TmpInvTra] ADD  CONSTRAINT [DF_TmpInvTra_value]  DEFAULT (0) FOR [value]
GO
ALTER TABLE [dbo].[TmpInvTra] ADD  CONSTRAINT [DF_TmpInvTra_type]  DEFAULT (0) FOR [type]
GO
ALTER TABLE [dbo].[TmpInvTra] ADD  CONSTRAINT [DF_TmpInvTra_grnRate]  DEFAULT (0) FOR [grnRate]
GO
ALTER TABLE [dbo].[TmpInvTra] ADD  CONSTRAINT [DF_TmpInvTra_return]  DEFAULT (0) FOR [return]
GO
ALTER TABLE [dbo].[TmpInvTra] ADD  CONSTRAINT [DF_TmpInvTra_lock]  DEFAULT (0) FOR [lock]
GO
ALTER TABLE [dbo].[TmpInvTra] ADD  CONSTRAINT [DF_TmpInvTra_couponNo]  DEFAULT (0) FOR [couponNo]
GO
ALTER TABLE [dbo].[TmpInvTra] ADD  CONSTRAINT [DF_TmpInvTra_tradate]  DEFAULT (1 / 1 / 1900) FOR [trdate]
GO
ALTER TABLE [dbo].[TmpInvTra] ADD  CONSTRAINT [DF_TmpInvTra_Rate]  DEFAULT (0) FOR [Rate]
GO
ALTER TABLE [dbo].[User] ADD  CONSTRAINT [DF_User_password]  DEFAULT (N'n/a') FOR [password]
GO
ALTER TABLE [dbo].[User] ADD  CONSTRAINT [DF_User_type]  DEFAULT (0) FOR [type]
GO
ALTER TABLE [dbo].[UserRights] ADD  CONSTRAINT [DF_UserRights_menu]  DEFAULT (N'n/a') FOR [menu]
GO
ALTER TABLE [dbo].[workers] ADD  CONSTRAINT [DF_workers_description]  DEFAULT (N'n/a') FOR [description]
GO
ALTER TABLE [dbo].[workers] ADD  CONSTRAINT [DF_workers_Default]  DEFAULT (0) FOR [Default]
GO
/****** Object:  StoredProcedure [dbo].[cex_CreateDocNo]    Script Date: 18/04/2026 15:05:22 ******/
SET ANSI_NULLS ON
GO
SET QUOTED_IDENTIFIER ON
GO
CREATE PROCEDURE [dbo].[cex_CreateDocNo]	
	@DocId varchar(6)
AS	
	DECLARE @newDocNo numeric(18,0), @newDocNoTemp numeric (18,0)

	SET @newDocNoTemp = (SELECT DocNo FROM DocNumber WHERE DocId = @DocId)+1
	
	UPDATE DocNumber SET DocNo=DocNo+1 WHERE DocId = @DocId
    SET @newDocNo = (SELECT DocNo FROM DocNumber WHERE DocId = @DocId)

	IF @newDocNoTemp<>@newDocNo
		BEGIN
			SET @newDocNo = 0
		END
	SELECT @newDocNo AS docNo

GO
/****** Object:  StoredProcedure [dbo].[sp_AdjSave]    Script Date: 18/04/2026 15:05:22 ******/
SET ANSI_NULLS ON
GO
SET QUOTED_IDENTIFIER ON
GO
CREATE PROCEDURE [dbo].[sp_AdjSave]
	@no numeric,
	@code varchar(25),
	@qty float,
	@rate float,
	@date varchar(10)
AS
BEGIN
	SET NOCOUNT ON;
	
	DECLARE @adjQty float
	
	SET @adjQty = @qty - (SELECT isnull(Quantity,0) FROM Stockmaster WHERE CODE=@code)
	
	insert into Adj_Trans ([no],[code],[qty],[rate]) values(@no,@code,@adjQty,@rate)
	update Stockmaster set Quantity=Quantity+@adjQty,[value]=[value]+(@rate * @adjQty),lstStkTake=@date where code=@code
END
GO
/****** Object:  StoredProcedure [dbo].[sp_Backup]    Script Date: 18/04/2026 15:05:22 ******/
SET ANSI_NULLS OFF
GO
SET QUOTED_IDENTIFIER ON
GO
CREATE PROCEDURE [dbo].[sp_Backup] AS

Declare @strSql varchar(4000)

BEGIN
	SET @strSql = 'BACKUP DATABASE Invoices TO DISK =' + '''D:\Backup\Invoices-' + CONVERT(VARCHAR(10),GETDATE(),10) + '.BAK'' WITH INIT'
	EXEC @strSql
END
GO
/****** Object:  StoredProcedure [dbo].[sp_Bincard]    Script Date: 18/04/2026 15:05:22 ******/
SET ANSI_NULLS ON
GO
SET QUOTED_IDENTIFIER ON
GO
-- EXEC sp_Bincard '30191015'
CREATE PROCEDURE [dbo].[sp_Bincard] 
	@ItemCode as varchar(20)
AS
BEGIN
	SELECT 'INV' as DocType, invtra.no AS DocNo, invtra.trDate as Date, invtra.code as ItemCode, invtra.Qty * -1 as Qty, invtra.discount, invtra.SellingRate as Rate, invtra.value, invtra.description, invoice.jobsheet from invtra INNER JOIN
	invoice ON invoice.NO=invtra.NO where invtra.code=@ItemCode

	UNION ALL
	SELECT 'INT' as DocType, invtraTmp.no AS DocNo, invtraTmp.trDate as Date, invtraTmp.code as ItemCode, invtraTmp.Qty * -1 as Qty, invtraTmp.discount, invtraTmp.SellingRate as Rate, invtraTmp.value, invtraTmp.description, invoiceTmp.jobsheet from invtraTmp INNER JOIN
	invoiceTmp ON invoiceTmp.NO=invtraTmp.NO where invtraTmp.code=@ItemCode

	UNION ALL
	SELECT 'GRN' as DocType, grntra.no AS DocNo, grn.Date, grntra.code as ItemCode, grntra.Qty, grntra.discount, grntra.Rate, grntra.value, stockmaster.description, 0 as jobsheet from grntra INNER JOIN 
	grn on grntra.no = grn.no INNER JOIN stockmaster on stockmaster.code = grntra.code where grntra.code=@ItemCode

	UNION ALL
	SELECT 'ADJ' as DocType, Adj_Trans.no AS DocNo, Adj_Head.Date, Adj_Trans.code as ItemCode, Adj_Trans.Qty, 0 as discount, Adj_Trans.Rate, (Adj_Trans.qty * Adj_Trans.rate) value, stockmaster.description, 0 as jobsheet from Adj_Trans INNER JOIN 
	Adj_Head on Adj_Trans.no = Adj_Head.no	INNER JOIN stockmaster on stockmaster.code = Adj_Trans.code where Adj_Trans.code=@ItemCode

	UNION ALL
	SELECT 'FRI' as DocType, no AS DocNo, trDate as Date, code as ItemCode, Qty * -1 as Qty, discount, SellingRate as Rate, value, description, 0 as jobsheet from FreeIssueTra where code=@ItemCode

	UNION ALL
	SELECT 'GTN' as DocType, no AS DocNo, trDate as Date, code as ItemCode, Qty * -1 as Qty, discount, SellingRate as Rate, value, description, 0 as jobsheet from gtntra where code=@ItemCode
	
END
GO
/****** Object:  StoredProcedure [dbo].[sp_DebtotFlag]    Script Date: 18/04/2026 15:05:22 ******/
SET ANSI_NULLS OFF
GO
SET QUOTED_IDENTIFIER OFF
GO
CREATE PROCEDURE [dbo].[sp_DebtotFlag] AS
	SELECT * FROM 
	(SELECT dbo.invoice.cuscode, dbo.invoice.[no], dbo.invoice.[date], dbo.invoice.[value], dbo.invoice.cusname, dbo.invoice.paid, dbo.invoice.lock, dbo.invoice.jobdone, 'INV' as doc
	 FROM    dbo.customer RIGHT OUTER JOIN
	                      dbo.invoice ON dbo.customer.code = dbo.invoice.cuscode WHERE VALUE-PAID>0) RSLT1
	LEFT JOIN
	(SELECT code as cuscode,Route, Category FROM customer) RSLT3
	ON RSLT1.cuscode = RSLT3.cuscode
	LEFT JOIN
	(SELECT     [no], '*' AS flag
	FROM         invtra
	WHERE     (code LIKE '%UPC%')
	GROUP BY [no]) RSLT2
	ON RSLT1.NO=RSLT2.NO
GO
/****** Object:  StoredProcedure [dbo].[sp_ExecSql]    Script Date: 18/04/2026 15:05:22 ******/
SET ANSI_NULLS ON
GO
SET QUOTED_IDENTIFIER ON
GO
CREATE PROCEDURE [dbo].[sp_ExecSql]
	@sql VARCHAR(8000)
AS
BEGIN
	SET NOCOUNT ON;
	EXEC(@sql)
END
GO
/****** Object:  StoredProcedure [dbo].[Sp_GetDateTimeFromSQLServer]    Script Date: 18/04/2026 15:05:22 ******/
SET ANSI_NULLS OFF
GO
SET QUOTED_IDENTIFIER OFF
GO
CREATE PROCEDURE [dbo].[Sp_GetDateTimeFromSQLServer]
AS
SELECT GETDATE() AS tDateTime
GO
/****** Object:  StoredProcedure [dbo].[sp_GetMasterPO]    Script Date: 18/04/2026 15:05:22 ******/
SET ANSI_NULLS OFF
GO
SET QUOTED_IDENTIFIER OFF
GO
CREATE PROCEDURE [dbo].[sp_GetMasterPO]
AS
SELECT * from POCus where [date]>date-15 and POUpload=0 order by MainPO desc
GO
/****** Object:  StoredProcedure [dbo].[sp_GetSerialInfor]    Script Date: 18/04/2026 15:05:22 ******/
SET ANSI_NULLS ON
GO
SET QUOTED_IDENTIFIER ON
GO
CREATE PROCEDURE [dbo].[sp_GetSerialInfor] 
	@SerialNo VARCHAR(25),
	@Selection int
AS
BEGIN
	IF @Selection=1
		BEGIN
		SELECT  dbo.StockSerialNo.SerialNo, dbo.StockSerialNo.Code AS ItemCode,
				dbo.STOCKMASTER.description AS ItemDescription, dbo.StockSerialNo.InvNo, 
				dbo.invoice.date AS InvDate, dbo.customer.code AS RetailerCode,
				dbo.customer.name AS RetailerName, dbo.StockSerialNo.Status,
				dbo.StockSerialNo.PrimarySN, isnull(dbo.StockSerialNo.CusTelephone,'') as CusTelephone,
				isnull(dbo.StockSerialNo.VehicleModle,'') as VehicleModle,
				isnull(dbo.StockSerialNo.VehicleNo,'') as VehicleNo,
				isnull(dbo.StockSerialNo.CusInvDate,'1/1/1900') as CusInvDate,
				isnull(dbo.StockSerialNo.Mileage,'') as Mileage,
				isnull(dbo.StockSerialNo.WarrantyExpDate,'1/1/1900') as WarrantyExpDate,
				dbo.StockSerialNo.UploadedWarrantyCard,
				dbo.StockSerialNo.UploadedWarranty,
				dbo.StockSerialNo.WarrantyClaimDate,
				dbo.StockSerialNo.WarrantyClaimMode,
				dbo.StockSerialNo.Id
		FROM    dbo.customer RIGHT OUTER JOIN
				dbo.invoice ON dbo.customer.code = dbo.invoice.cuscode RIGHT OUTER JOIN
				dbo.StockSerialNo LEFT OUTER JOIN
				dbo.STOCKMASTER ON dbo.StockSerialNo.Code = dbo.STOCKMASTER.code ON dbo.invoice.no = dbo.StockSerialNo.InvNo
		WHERE	dbo.StockSerialNo.SerialNo=@SerialNo
		END
	ELSE IF @Selection=2
		BEGIN
		SELECT  dbo.StockSerialNo.PrimarySN AS [Primary.SN],
				dbo.StockSerialNo.SerialNo, dbo.StockSerialNo.Code AS [Item.Code],
				dbo.STOCKMASTER.description AS [Item.Description], dbo.StockSerialNo.InvNo as [Inv.No], 
				dbo.invoice.date AS InvDate, dbo.customer.code AS [Retailer.Code],
				dbo.customer.name AS [Retailer.Name],
				isnull(dbo.StockSerialNo.CusTelephone,'') as [Cus.Telephone],
				isnull(dbo.StockSerialNo.VehicleModle,'') as [Vehicle.Modle],
				isnull(dbo.StockSerialNo.VehicleNo,'') as [Vehicle.No],
				isnull(dbo.StockSerialNo.Mileage,'') as Mileage,
				isnull(dbo.StockSerialNo.CusInvDate,'1/1/1900') as [RT.Inv.Date]
		FROM    dbo.customer RIGHT OUTER JOIN
				dbo.invoice ON dbo.customer.code = dbo.invoice.cuscode RIGHT OUTER JOIN
				dbo.StockSerialNo LEFT OUTER JOIN
				dbo.STOCKMASTER ON dbo.StockSerialNo.Code = dbo.STOCKMASTER.code ON dbo.invoice.no = dbo.StockSerialNo.InvNo
		WHERE	dbo.StockSerialNo.PrimarySN=@SerialNo
		END
END
GO
/****** Object:  StoredProcedure [dbo].[sp_InvHeadEdit]    Script Date: 18/04/2026 15:05:22 ******/
SET ANSI_NULLS ON
GO
SET QUOTED_IDENTIFIER ON
GO
CREATE PROCEDURE [dbo].[sp_InvHeadEdit]
	@no numeric,
	@InvValue float
AS
BEGIN
	SET NOCOUNT ON;
	UPDATE invoice SET VALUE=@InvValue WHERE no=@no
END
GO
/****** Object:  StoredProcedure [dbo].[sp_InvHeadEditTmp]    Script Date: 18/04/2026 15:05:22 ******/
SET ANSI_NULLS ON
GO
SET QUOTED_IDENTIFIER ON
GO
CREATE PROCEDURE [dbo].[sp_InvHeadEditTmp]
	@no numeric,
	@InvValue float
AS
BEGIN
	SET NOCOUNT ON;
	UPDATE invoiceTmp SET VALUE=@InvValue WHERE no=@no
END
GO
/****** Object:  StoredProcedure [dbo].[sp_InvHeadSave]    Script Date: 18/04/2026 15:05:22 ******/
SET ANSI_NULLS ON
GO
SET QUOTED_IDENTIFIER OFF
GO
CREATE PROCEDURE [dbo].[sp_InvHeadSave]
	@cuscode nvarchar(20),
	@date smalldatetime,
	@cusname nvarchar(50),
	@systemref nvarchar(30),
	@user char(10),
	@InvType int,
	@computer nvarchar(50),
	@RecAmount  float
AS
BEGIN
	SET NOCOUNT ON;
	INSERT INTO invoice
	([cuscode],[date],[cusname],[systemref],[user],[InvType],jobdone,Computer,CashRec)
	VALUES(@cuscode,@date,@cusname,@systemref,@user,@InvType,@user,@computer,@RecAmount)
	
	Declare @InvNo numeric 
	
	SELECT [no] FROM invoice WHERE NO=@@IDENTITY
END
GO
/****** Object:  StoredProcedure [dbo].[sp_InvHeadSaveTmp]    Script Date: 18/04/2026 15:05:22 ******/
SET ANSI_NULLS ON
GO
SET QUOTED_IDENTIFIER OFF
GO
CREATE PROCEDURE [dbo].[sp_InvHeadSaveTmp]
	@cuscode nvarchar(20),
	@date smalldatetime,
	@cusname nvarchar(50),
	@systemref nvarchar(30),
	@user char(10),
	@InvType int,
	@computer nvarchar(50),
	@RecAmount  float
AS
BEGIN
	SET NOCOUNT ON;
	INSERT INTO invoiceTmp
	([cuscode],[date],[cusname],[systemref],[user],[InvType],jobdone,Computer,CashRec)
	VALUES(@cuscode,@date,@cusname,@systemref,@user,@InvType,@user,@computer,@RecAmount)
	
	Declare @InvNo numeric 
	
	SELECT [no] FROM invoiceTmp WHERE NO=@@IDENTITY
END
GO
/****** Object:  StoredProcedure [dbo].[sp_InvHeadUpdate]    Script Date: 18/04/2026 15:05:22 ******/
SET ANSI_NULLS ON
GO
SET QUOTED_IDENTIFIER ON
GO
CREATE PROCEDURE [dbo].[sp_InvHeadUpdate]
	@sql1 VARCHAR(8000),
	@sql2 VARCHAR(8000),
	@sql3 VARCHAR(8000),
	@sql4 VARCHAR(8000),
	@sql5 VARCHAR(8000),
	@sql6 VARCHAR(8000)
AS
BEGIN
	SET NOCOUNT ON;
	IF LEN(@sql1)>0
		EXEC(@sql1)
		
	IF LEN(@sql2)>0
		EXEC(@sql2)
	
	IF LEN(@sql3)>0
		EXEC(@sql3)
	
	IF LEN(@sql4)>0
		EXEC(@sql4)
	
	IF LEN(@sql5)>0
		EXEC(@sql5)
	
	IF LEN(@sql3)>0
		EXEC(@sql6)
END
GO
/****** Object:  StoredProcedure [dbo].[sp_InvHeadUpdateEdit]    Script Date: 18/04/2026 15:05:22 ******/
SET ANSI_NULLS ON
GO
SET QUOTED_IDENTIFIER ON
GO
CREATE PROCEDURE [dbo].[sp_InvHeadUpdateEdit]
	@sql1 VARCHAR(8000),
	@sql2 VARCHAR(8000)
AS
BEGIN
	SET NOCOUNT ON;
	EXEC(@sql1)
	EXEC(@sql2)
END
GO
/****** Object:  StoredProcedure [dbo].[sp_InvTransSave]    Script Date: 18/04/2026 15:05:22 ******/
SET ANSI_NULLS ON
GO
SET QUOTED_IDENTIFIER ON
GO
CREATE PROCEDURE [dbo].[sp_InvTransSave]
	@no numeric,
	@code nvarchar(25),
	@description nvarchar(75),
	@SellingRate float,
	@discount float,
	@discount2Type int,
	@qty float,
	@value float,
	@EditId float,
	@OrgRate float
AS
BEGIN
	SET NOCOUNT ON;
	
	DECLARE @grnRate float
	DECLARE @trdate smalldatetime
	DECLARE @qtyBal float
	
	SET @trdate=GETDATE()
	
	SET @grnRate = (SELECT ISNULL((VALUE/QUANTITY),0) FROM STOCKMASTER WHERE CODE=@code AND QUANTITY>0)
	SET @qtyBal = (SELECT QUANTITY FROM STOCKMASTER WHERE CODE=@code)
	
	UPDATE STOCKMASTER SET QUANTITY=ISNULL(QUANTITY-@qty,0),VALUE=ISNULL(VALUE-(@grnRate*@qty),0) WHERE CODE=@code

	Declare @RetQty float
	SET @RetQty=0
	if @qty<0
	BEGIN
		SET @RetQty=@qty*-1		
	END
	
	insert into invtra ([no],[code],[description],[sellingrate],[discount],[discount2Type],
						[qty],[value],[grnrate],[trdate],[return],Rate)
	VALUES(@no,@code,@description,@SellingRate,@discount,@discount2Type,@qty,@value,@grnRate,@trdate,@RetQty,@OrgRate)

	IF @EditId <>0 
	BEGIN
		update invtra set [return]=@qty where id=@EditId
	END
	
	IF ((@qtyBal-@qty)<0)
	BEGIN
		UPDATE STOCKMASTER SET QUANTITY=0 WHERE CODE=@code AND QUANTITY<0
	END
	
	Declare @Id numeric 
	
	SELECT [id] FROM invtra WHERE id=@@IDENTITY
END
GO
/****** Object:  StoredProcedure [dbo].[sp_InvTransSaveTmp]    Script Date: 18/04/2026 15:05:22 ******/
SET ANSI_NULLS ON
GO
SET QUOTED_IDENTIFIER ON
GO
CREATE PROCEDURE [dbo].[sp_InvTransSaveTmp]
	@no numeric,
	@code nvarchar(25),
	@description nvarchar(75),
	@SellingRate float,
	@discount float,
	@discount2Type int,
	@qty float,
	@value float,
	@EditId float,
	@OrgRate float
AS
BEGIN
	SET NOCOUNT ON;
	
	DECLARE @grnRate float
	DECLARE @trdate smalldatetime
	DECLARE @qtyBal float
	
	SET @trdate=GETDATE()
	
	SET @grnRate = (SELECT ISNULL((VALUE/QUANTITY),0) FROM STOCKMASTER WHERE CODE=@code AND QUANTITY>0)
	SET @qtyBal = (SELECT QUANTITY FROM STOCKMASTER WHERE CODE=@code)
	
	UPDATE STOCKMASTER SET QUANTITY=ISNULL(QUANTITY-@qty,0),VALUE=ISNULL(VALUE-(@grnRate*@qty),0) WHERE CODE=@code

	Declare @RetQty float
	SET @RetQty=0
	if @qty<0
	BEGIN
		SET @RetQty=@qty*-1		
	END
	
	insert into invtraTmp ([no],[code],[description],[sellingrate],[discount],[discount2Type],
						[qty],[value],[grnrate],[trdate],[return],Rate)
	VALUES(@no,@code,@description,@SellingRate,@discount,@discount2Type,@qty,@value,@grnRate,@trdate,@RetQty,@OrgRate)

	IF @EditId <>0 
	BEGIN
		update invtraTmp set [return]=@qty where id=@EditId
	END
	
	IF ((@qtyBal-@qty)<0)
	BEGIN
		UPDATE STOCKMASTER SET QUANTITY=0 WHERE CODE=@code AND QUANTITY<0
	END
	
	Declare @Id numeric 
	
	SELECT [id] FROM invtraTmp WHERE id=@@IDENTITY
END
GO
/****** Object:  StoredProcedure [dbo].[sp_JobHeaderSave]    Script Date: 18/04/2026 15:05:22 ******/
SET ANSI_NULLS ON
GO
SET QUOTED_IDENTIFIER ON
GO
CREATE PROCEDURE [dbo].[sp_JobHeaderSave]
	@date smalldatetime,
	@name nvarchar(25),
	@address nvarchar(50),
	@telephone char(33),
	@cusscode nvarchar(10)
AS
BEGIN
	SET NOCOUNT ON;
	INSERT INTO JobHeader
	([Date],[Name],[Address],[Telephone],[CusCode])
	VALUES(@date,@name,@address,@telephone,@cusscode)
	
	Declare @JobNo numeric 
	
	SELECT [JobNo] FROM JobHeader WHERE JobNo=@@IDENTITY
END
GO
/****** Object:  StoredProcedure [dbo].[sp_PNHeadSave]    Script Date: 18/04/2026 15:05:22 ******/
SET ANSI_NULLS ON
GO
SET QUOTED_IDENTIFIER ON
GO
CREATE PROCEDURE [dbo].[sp_PNHeadSave]
	@Date nvarchar(25),
	@User nvarchar(10)
AS
BEGIN
	SET NOCOUNT ON;
	
	DECLARE @PNN numeric
	
	INSERT INTO ProdNoteHeader
	([Date],[User])
	VALUES(@Date,@User)
	
	SET @PNN = (SELECT [PNN] FROM ProdNoteHeader WHERE PNN=@@IDENTITY)
	
	INSERT INTO Document (Ref,Doc) VALUES('PDN',@PNN)
	
	SELECT @PNN AS PNN
END
GO
/****** Object:  StoredProcedure [dbo].[sp_PNTransDelete]    Script Date: 18/04/2026 15:05:22 ******/
SET ANSI_NULLS ON
GO
SET QUOTED_IDENTIFIER ON
GO
CREATE PROCEDURE [dbo].[sp_PNTransDelete]
	@PNN numeric,
	@MainProduct nvarchar(25),
	@MaterialProduct nvarchar(25),
	@FIQty float,
	@RMQty float,
	@BOQQty float,
	@Cost float,
	@Type int
AS
BEGIN
	SET NOCOUNT ON;
	
	INSERT INTO ProdNote
	([PNN],[MainProduct],[MaterialProduct],[FIQty],[RMQty],[BOQQty],[Cost],[Type])
	VALUES(@PNN,@MainProduct,@MaterialProduct,@FIQty,@RMQty*-1,@BOQQty,@Cost,@Type)
	
	UPDATE STOCKMASTER SET QUANTITY=(QUANTITY+@RMQty),VALUE=VALUE+(@Cost*@RMQty) WHERE code=@MaterialProduct and [type]=0
	
	update ProdNoteHeader SET [Cancel]=1 where [PNN]=@PNN
END
GO
/****** Object:  StoredProcedure [dbo].[sp_PNTransSave]    Script Date: 18/04/2026 15:05:22 ******/
SET ANSI_NULLS ON
GO
SET QUOTED_IDENTIFIER ON
GO
CREATE PROCEDURE [dbo].[sp_PNTransSave]
	@PNN numeric,
	@MainProduct nvarchar(25),
	@MaterialProduct nvarchar(25),
	@FIQty float,
	@RMQty float,
	@BOQQty float,
	@Type int,
	@TypeItm int
AS
BEGIN
	SET NOCOUNT ON;
	
	DECLARE @Cost float
	DECLARE @RmCost float
	
	if @typeItm=0
		begin
			SET @Cost = isnull((select round(value/quantity,2) from stockmaster where code=@MaterialProduct AND quantity>0),0)
		end
	
	if @typeItm=1
		begin
			SET @Cost = isnull((select selling from stockmaster where code=@MaterialProduct),0)
		end
	
	INSERT INTO ProdNote
	([PNN],[MainProduct],[MaterialProduct],[FIQty],[RMQty],[BOQQty],[Cost],[Type])
	VALUES(@PNN,@MainProduct,@MaterialProduct,@FIQty,@RMQty,@BOQQty,@Cost,@Type)
			
	UPDATE STOCKMASTER SET QUANTITY=(QUANTITY-@RMQty),VALUE=VALUE-(@Cost*@RMQty) WHERE code=@MaterialProduct
	UPDATE STOCKMASTER SET QUANTITY=0,VALUE=0 WHERE QUANTITY<0 or type=1

	SET @RmCost=(@Cost*@RMQty)
		
	SELECT @RmCost AS RmCost

END
GO
/****** Object:  StoredProcedure [dbo].[sp_PNTransSavePrimary]    Script Date: 18/04/2026 15:05:22 ******/
SET ANSI_NULLS ON
GO
SET QUOTED_IDENTIFIER ON
GO
CREATE PROCEDURE [dbo].[sp_PNTransSavePrimary]
	@PNN numeric,
	@MainProduct nvarchar(25),
	@MaterialProduct nvarchar(25),
	@FIQty float,
	@RMQty float,
	@BOQQty float,
	@Type int,
	@CostPrimary float
AS
BEGIN
	SET NOCOUNT ON;
	INSERT INTO ProdNote
	([PNN],[MainProduct],[MaterialProduct],[FIQty],[RMQty],[BOQQty],[Cost],[Type])
	VALUES(@PNN,@MainProduct,@MaterialProduct,@FIQty,@RMQty,@BOQQty,@CostPrimary,@Type)
END
GO
EXEC sys.sp_addextendedproperty @name=N'MS_Description', @value=N'(N''N/A'')' , @level0type=N'SCHEMA',@level0name=N'dbo', @level1type=N'TABLE',@level1name=N'TmpInvTra', @level2type=N'COLUMN',@level2name=N'code'
GO
EXEC sys.sp_addextendedproperty @name=N'MS_Description', @value=N'(N''N/A'')' , @level0type=N'SCHEMA',@level0name=N'dbo', @level1type=N'TABLE',@level1name=N'TmpInvTra', @level2type=N'COLUMN',@level2name=N'description'
GO
EXEC sys.sp_addextendedproperty @name=N'MS_DiagramPane1', @value=N'[0E232FF0-B466-11cf-A24F-00AA00A3EFFF, 1.00]
Begin DesignProperties = 
   Begin PaneConfigurations = 
      Begin PaneConfiguration = 0
         NumPanes = 4
         Configuration = "(H (1[40] 4[20] 2[20] 3) )"
      End
      Begin PaneConfiguration = 1
         NumPanes = 3
         Configuration = "(H (1 [50] 4 [25] 3))"
      End
      Begin PaneConfiguration = 2
         NumPanes = 3
         Configuration = "(H (1 [50] 2 [25] 3))"
      End
      Begin PaneConfiguration = 3
         NumPanes = 3
         Configuration = "(H (4 [30] 2 [40] 3))"
      End
      Begin PaneConfiguration = 4
         NumPanes = 2
         Configuration = "(H (1 [56] 3))"
      End
      Begin PaneConfiguration = 5
         NumPanes = 2
         Configuration = "(H (2 [66] 3))"
      End
      Begin PaneConfiguration = 6
         NumPanes = 2
         Configuration = "(H (4 [50] 3))"
      End
      Begin PaneConfiguration = 7
         NumPanes = 1
         Configuration = "(V (3))"
      End
      Begin PaneConfiguration = 8
         NumPanes = 3
         Configuration = "(H (1[56] 4[18] 2) )"
      End
      Begin PaneConfiguration = 9
         NumPanes = 2
         Configuration = "(H (1 [75] 4))"
      End
      Begin PaneConfiguration = 10
         NumPanes = 2
         Configuration = "(H (1[66] 2) )"
      End
      Begin PaneConfiguration = 11
         NumPanes = 2
         Configuration = "(H (4 [60] 2))"
      End
      Begin PaneConfiguration = 12
         NumPanes = 1
         Configuration = "(H (1) )"
      End
      Begin PaneConfiguration = 13
         NumPanes = 1
         Configuration = "(V (4))"
      End
      Begin PaneConfiguration = 14
         NumPanes = 1
         Configuration = "(V (2))"
      End
      ActivePaneConfig = 0
   End
   Begin DiagramPane = 
      Begin Origin = 
         Top = 0
         Left = 0
      End
      Begin Tables = 
         Begin Table = "AdjTypes"
            Begin Extent = 
               Top = 6
               Left = 38
               Bottom = 110
               Right = 198
            End
            DisplayFlags = 280
            TopColumn = 0
         End
         Begin Table = "Adj_Head"
            Begin Extent = 
               Top = 6
               Left = 236
               Bottom = 125
               Right = 396
            End
            DisplayFlags = 280
            TopColumn = 0
         End
         Begin Table = "STOCKMASTER"
            Begin Extent = 
               Top = 114
               Left = 38
               Bottom = 233
               Right = 202
            End
            DisplayFlags = 280
            TopColumn = 0
         End
         Begin Table = "Adj_Trans"
            Begin Extent = 
               Top = 126
               Left = 240
               Bottom = 245
               Right = 400
            End
            DisplayFlags = 280
            TopColumn = 0
         End
      End
   End
   Begin SQLPane = 
   End
   Begin DataPane = 
      Begin ParameterDefaults = ""
      End
   End
   Begin CriteriaPane = 
      Begin ColumnWidths = 11
         Column = 1440
         Alias = 900
         Table = 1170
         Output = 720
         Append = 1400
         NewValue = 1170
         SortType = 1350
         SortOrder = 1410
         GroupBy = 1350
         Filter = 1350
         Or = 1350
         Or = 1350
         Or = 1350
      End
   End
End
' , @level0type=N'SCHEMA',@level0name=N'dbo', @level1type=N'VIEW',@level1name=N'AdjQuery'
GO
EXEC sys.sp_addextendedproperty @name=N'MS_DiagramPaneCount', @value=1 , @level0type=N'SCHEMA',@level0name=N'dbo', @level1type=N'VIEW',@level1name=N'AdjQuery'
GO
EXEC sys.sp_addextendedproperty @name=N'MS_DiagramPane1', @value=N'[0E232FF0-B466-11cf-A24F-00AA00A3EFFF, 1.00]
Begin DesignProperties = 
   Begin PaneConfigurations = 
      Begin PaneConfiguration = 0
         NumPanes = 4
         Configuration = "(H (1[27] 4[31] 2[12] 3) )"
      End
      Begin PaneConfiguration = 1
         NumPanes = 3
         Configuration = "(H (1 [50] 4 [25] 3))"
      End
      Begin PaneConfiguration = 2
         NumPanes = 3
         Configuration = "(H (1 [50] 2 [25] 3))"
      End
      Begin PaneConfiguration = 3
         NumPanes = 3
         Configuration = "(H (4 [30] 2 [40] 3))"
      End
      Begin PaneConfiguration = 4
         NumPanes = 2
         Configuration = "(H (1 [56] 3))"
      End
      Begin PaneConfiguration = 5
         NumPanes = 2
         Configuration = "(H (2 [66] 3))"
      End
      Begin PaneConfiguration = 6
         NumPanes = 2
         Configuration = "(H (4 [50] 3))"
      End
      Begin PaneConfiguration = 7
         NumPanes = 1
         Configuration = "(V (3))"
      End
      Begin PaneConfiguration = 8
         NumPanes = 3
         Configuration = "(H (1[56] 4[18] 2) )"
      End
      Begin PaneConfiguration = 9
         NumPanes = 2
         Configuration = "(H (1 [75] 4))"
      End
      Begin PaneConfiguration = 10
         NumPanes = 2
         Configuration = "(H (1[66] 2) )"
      End
      Begin PaneConfiguration = 11
         NumPanes = 2
         Configuration = "(H (4 [60] 2))"
      End
      Begin PaneConfiguration = 12
         NumPanes = 1
         Configuration = "(H (1) )"
      End
      Begin PaneConfiguration = 13
         NumPanes = 1
         Configuration = "(V (4))"
      End
      Begin PaneConfiguration = 14
         NumPanes = 1
         Configuration = "(V (2))"
      End
      ActivePaneConfig = 0
   End
   Begin DiagramPane = 
      Begin Origin = 
         Top = 0
         Left = 0
      End
      Begin Tables = 
         Begin Table = "cashhandle"
            Begin Extent = 
               Top = 6
               Left = 38
               Bottom = 140
               Right = 198
            End
            DisplayFlags = 280
            TopColumn = 16
         End
         Begin Table = "Bank"
            Begin Extent = 
               Top = 6
               Left = 236
               Bottom = 125
               Right = 396
            End
            DisplayFlags = 280
            TopColumn = 0
         End
      End
   End
   Begin SQLPane = 
   End
   Begin DataPane = 
      Begin ParameterDefaults = ""
      End
      Begin ColumnWidths = 10
         Width = 284
         Width = 1500
         Width = 2370
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
      End
   End
   Begin CriteriaPane = 
      Begin ColumnWidths = 11
         Column = 4035
         Alias = 900
         Table = 1170
         Output = 720
         Append = 1400
         NewValue = 1170
         SortType = 1350
         SortOrder = 1410
         GroupBy = 1350
         Filter = 1350
         Or = 1350
         Or = 1350
         Or = 1350
      End
   End
End
' , @level0type=N'SCHEMA',@level0name=N'dbo', @level1type=N'VIEW',@level1name=N'BankExpenses'
GO
EXEC sys.sp_addextendedproperty @name=N'MS_DiagramPaneCount', @value=1 , @level0type=N'SCHEMA',@level0name=N'dbo', @level1type=N'VIEW',@level1name=N'BankExpenses'
GO
EXEC sys.sp_addextendedproperty @name=N'MS_DiagramPane1', @value=N'[0E232FF0-B466-11cf-A24F-00AA00A3EFFF, 1.00]
Begin DesignProperties = 
   Begin PaneConfigurations = 
      Begin PaneConfiguration = 0
         NumPanes = 4
         Configuration = "(H (1[40] 4[20] 2[20] 3) )"
      End
      Begin PaneConfiguration = 1
         NumPanes = 3
         Configuration = "(H (1 [50] 4 [25] 3))"
      End
      Begin PaneConfiguration = 2
         NumPanes = 3
         Configuration = "(H (1 [50] 2 [25] 3))"
      End
      Begin PaneConfiguration = 3
         NumPanes = 3
         Configuration = "(H (4 [30] 2 [40] 3))"
      End
      Begin PaneConfiguration = 4
         NumPanes = 2
         Configuration = "(H (1 [56] 3))"
      End
      Begin PaneConfiguration = 5
         NumPanes = 2
         Configuration = "(H (2 [66] 3))"
      End
      Begin PaneConfiguration = 6
         NumPanes = 2
         Configuration = "(H (4 [50] 3))"
      End
      Begin PaneConfiguration = 7
         NumPanes = 1
         Configuration = "(V (3))"
      End
      Begin PaneConfiguration = 8
         NumPanes = 3
         Configuration = "(H (1[56] 4[18] 2) )"
      End
      Begin PaneConfiguration = 9
         NumPanes = 2
         Configuration = "(H (1 [75] 4))"
      End
      Begin PaneConfiguration = 10
         NumPanes = 2
         Configuration = "(H (1[66] 2) )"
      End
      Begin PaneConfiguration = 11
         NumPanes = 2
         Configuration = "(H (4 [60] 2))"
      End
      Begin PaneConfiguration = 12
         NumPanes = 1
         Configuration = "(H (1) )"
      End
      Begin PaneConfiguration = 13
         NumPanes = 1
         Configuration = "(V (4))"
      End
      Begin PaneConfiguration = 14
         NumPanes = 1
         Configuration = "(V (2))"
      End
      ActivePaneConfig = 0
   End
   Begin DiagramPane = 
      Begin Origin = 
         Top = 0
         Left = 0
      End
      Begin Tables = 
         Begin Table = "STOCKMASTER"
            Begin Extent = 
               Top = 6
               Left = 38
               Bottom = 125
               Right = 202
            End
            DisplayFlags = 280
            TopColumn = 0
         End
         Begin Table = "DamageTra"
            Begin Extent = 
               Top = 6
               Left = 240
               Bottom = 125
               Right = 400
            End
            DisplayFlags = 280
            TopColumn = 7
         End
         Begin Table = "suplier"
            Begin Extent = 
               Top = 126
               Left = 38
               Bottom = 245
               Right = 198
            End
            DisplayFlags = 280
            TopColumn = 0
         End
         Begin Table = "Damage"
            Begin Extent = 
               Top = 126
               Left = 236
               Bottom = 245
               Right = 396
            End
            DisplayFlags = 280
            TopColumn = 0
         End
      End
   End
   Begin SQLPane = 
   End
   Begin DataPane = 
      Begin ParameterDefaults = ""
      End
      Begin ColumnWidths = 9
         Width = 284
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
      End
   End
   Begin CriteriaPane = 
      Begin ColumnWidths = 11
         Column = 1440
         Alias = 900
         Table = 1170
         Output = 720
         Append = 1400
         NewValue = 1170
         SortType = 1350
         SortOrder = 1410
         GroupBy = 1350
         Filter = 1350
         Or = 1350
         Or = 1350
         Or = 1350
      En' , @level0type=N'SCHEMA',@level0name=N'dbo', @level1type=N'VIEW',@level1name=N'DamageQuery'
GO
EXEC sys.sp_addextendedproperty @name=N'MS_DiagramPane2', @value=N'd
   End
End
' , @level0type=N'SCHEMA',@level0name=N'dbo', @level1type=N'VIEW',@level1name=N'DamageQuery'
GO
EXEC sys.sp_addextendedproperty @name=N'MS_DiagramPaneCount', @value=2 , @level0type=N'SCHEMA',@level0name=N'dbo', @level1type=N'VIEW',@level1name=N'DamageQuery'
GO
EXEC sys.sp_addextendedproperty @name=N'MS_DiagramPane1', @value=N'[0E232FF0-B466-11cf-A24F-00AA00A3EFFF, 1.00]
Begin DesignProperties = 
   Begin PaneConfigurations = 
      Begin PaneConfiguration = 0
         NumPanes = 4
         Configuration = "(H (1[40] 4[20] 2[20] 3) )"
      End
      Begin PaneConfiguration = 1
         NumPanes = 3
         Configuration = "(H (1 [50] 4 [25] 3))"
      End
      Begin PaneConfiguration = 2
         NumPanes = 3
         Configuration = "(H (1 [50] 2 [25] 3))"
      End
      Begin PaneConfiguration = 3
         NumPanes = 3
         Configuration = "(H (4 [30] 2 [40] 3))"
      End
      Begin PaneConfiguration = 4
         NumPanes = 2
         Configuration = "(H (1 [56] 3))"
      End
      Begin PaneConfiguration = 5
         NumPanes = 2
         Configuration = "(H (2 [66] 3))"
      End
      Begin PaneConfiguration = 6
         NumPanes = 2
         Configuration = "(H (4 [50] 3))"
      End
      Begin PaneConfiguration = 7
         NumPanes = 1
         Configuration = "(V (3))"
      End
      Begin PaneConfiguration = 8
         NumPanes = 3
         Configuration = "(H (1[56] 4[18] 2) )"
      End
      Begin PaneConfiguration = 9
         NumPanes = 2
         Configuration = "(H (1 [75] 4))"
      End
      Begin PaneConfiguration = 10
         NumPanes = 2
         Configuration = "(H (1[66] 2) )"
      End
      Begin PaneConfiguration = 11
         NumPanes = 2
         Configuration = "(H (4 [60] 2))"
      End
      Begin PaneConfiguration = 12
         NumPanes = 1
         Configuration = "(H (1) )"
      End
      Begin PaneConfiguration = 13
         NumPanes = 1
         Configuration = "(V (4))"
      End
      Begin PaneConfiguration = 14
         NumPanes = 1
         Configuration = "(V (2))"
      End
      ActivePaneConfig = 0
   End
   Begin DiagramPane = 
      Begin Origin = 
         Top = 0
         Left = 0
      End
      Begin Tables = 
         Begin Table = "Document"
            Begin Extent = 
               Top = 6
               Left = 38
               Bottom = 143
               Right = 198
            End
            DisplayFlags = 280
            TopColumn = 0
         End
      End
   End
   Begin SQLPane = 
   End
   Begin DataPane = 
      Begin ParameterDefaults = ""
      End
      Begin ColumnWidths = 9
         Width = 284
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
      End
   End
   Begin CriteriaPane = 
      Begin ColumnWidths = 11
         Column = 1440
         Alias = 900
         Table = 1170
         Output = 720
         Append = 1400
         NewValue = 1170
         SortType = 1350
         SortOrder = 1410
         GroupBy = 1350
         Filter = 1350
         Or = 1350
         Or = 1350
         Or = 1350
      End
   End
End
' , @level0type=N'SCHEMA',@level0name=N'dbo', @level1type=N'VIEW',@level1name=N'DocumentQuery'
GO
EXEC sys.sp_addextendedproperty @name=N'MS_DiagramPaneCount', @value=1 , @level0type=N'SCHEMA',@level0name=N'dbo', @level1type=N'VIEW',@level1name=N'DocumentQuery'
GO
EXEC sys.sp_addextendedproperty @name=N'MS_DiagramPane1', @value=N'[0E232FF0-B466-11cf-A24F-00AA00A3EFFF, 1.00]
Begin DesignProperties = 
   Begin PaneConfigurations = 
      Begin PaneConfiguration = 0
         NumPanes = 4
         Configuration = "(H (1[39] 4[25] 2[20] 3) )"
      End
      Begin PaneConfiguration = 1
         NumPanes = 3
         Configuration = "(H (1 [50] 4 [25] 3))"
      End
      Begin PaneConfiguration = 2
         NumPanes = 3
         Configuration = "(H (1 [50] 2 [25] 3))"
      End
      Begin PaneConfiguration = 3
         NumPanes = 3
         Configuration = "(H (4 [30] 2 [40] 3))"
      End
      Begin PaneConfiguration = 4
         NumPanes = 2
         Configuration = "(H (1 [56] 3))"
      End
      Begin PaneConfiguration = 5
         NumPanes = 2
         Configuration = "(H (2 [66] 3))"
      End
      Begin PaneConfiguration = 6
         NumPanes = 2
         Configuration = "(H (4 [50] 3))"
      End
      Begin PaneConfiguration = 7
         NumPanes = 1
         Configuration = "(V (3))"
      End
      Begin PaneConfiguration = 8
         NumPanes = 3
         Configuration = "(H (1[56] 4[18] 2) )"
      End
      Begin PaneConfiguration = 9
         NumPanes = 2
         Configuration = "(H (1 [75] 4))"
      End
      Begin PaneConfiguration = 10
         NumPanes = 2
         Configuration = "(H (1[66] 2) )"
      End
      Begin PaneConfiguration = 11
         NumPanes = 2
         Configuration = "(H (4 [60] 2))"
      End
      Begin PaneConfiguration = 12
         NumPanes = 1
         Configuration = "(H (1) )"
      End
      Begin PaneConfiguration = 13
         NumPanes = 1
         Configuration = "(V (4))"
      End
      Begin PaneConfiguration = 14
         NumPanes = 1
         Configuration = "(V (2))"
      End
      ActivePaneConfig = 0
   End
   Begin DiagramPane = 
      Begin Origin = 
         Top = -105
         Left = 0
      End
      Begin Tables = 
         Begin Table = "customer"
            Begin Extent = 
               Top = 170
               Left = 361
               Bottom = 318
               Right = 522
            End
            DisplayFlags = 280
            TopColumn = 17
         End
         Begin Table = "Color"
            Begin Extent = 
               Top = 64
               Left = 813
               Bottom = 168
               Right = 973
            End
            DisplayFlags = 280
            TopColumn = 0
         End
         Begin Table = "estimate"
            Begin Extent = 
               Top = 0
               Left = 24
               Bottom = 165
               Right = 184
            End
            DisplayFlags = 280
            TopColumn = 4
         End
         Begin Table = "InsuranceCompany"
            Begin Extent = 
               Top = 129
               Left = 702
               Bottom = 295
               Right = 862
            End
            DisplayFlags = 280
            TopColumn = 0
         End
         Begin Table = "STOCKMASTER"
            Begin Extent = 
               Top = 1
               Left = 658
               Bottom = 120
               Right = 822
            End
            DisplayFlags = 280
            TopColumn = 0
         End
         Begin Table = "esttra"
            Begin Extent = 
               Top = 18
               Left = 251
               Bottom = 137
               Right = 411
            End
            DisplayFlags = 280
            TopColumn = 7
         End
      End
   End
   Begin SQLPane = 
   End
   Begin DataPane = 
      Begin ParameterDefaults = ""
      End
      Begin ColumnWidths = 10
         Width = 284
         Width = 1500
         Wid' , @level0type=N'SCHEMA',@level0name=N'dbo', @level1type=N'VIEW',@level1name=N'estimateQuery'
GO
EXEC sys.sp_addextendedproperty @name=N'MS_DiagramPane2', @value=N'th = 1500
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
      End
   End
   Begin CriteriaPane = 
      Begin ColumnWidths = 11
         Column = 1440
         Alias = 900
         Table = 1170
         Output = 720
         Append = 1400
         NewValue = 1170
         SortType = 1350
         SortOrder = 1410
         GroupBy = 1350
         Filter = 1350
         Or = 1350
         Or = 1350
         Or = 1350
      End
   End
End
' , @level0type=N'SCHEMA',@level0name=N'dbo', @level1type=N'VIEW',@level1name=N'estimateQuery'
GO
EXEC sys.sp_addextendedproperty @name=N'MS_DiagramPaneCount', @value=2 , @level0type=N'SCHEMA',@level0name=N'dbo', @level1type=N'VIEW',@level1name=N'estimateQuery'
GO
EXEC sys.sp_addextendedproperty @name=N'MS_DiagramPane1', @value=N'[0E232FF0-B466-11cf-A24F-00AA00A3EFFF, 1.00]
Begin DesignProperties = 
   Begin PaneConfigurations = 
      Begin PaneConfiguration = 0
         NumPanes = 4
         Configuration = "(H (1[40] 4[20] 2[20] 3) )"
      End
      Begin PaneConfiguration = 1
         NumPanes = 3
         Configuration = "(H (1 [50] 4 [25] 3))"
      End
      Begin PaneConfiguration = 2
         NumPanes = 3
         Configuration = "(H (1 [50] 2 [25] 3))"
      End
      Begin PaneConfiguration = 3
         NumPanes = 3
         Configuration = "(H (4 [30] 2 [40] 3))"
      End
      Begin PaneConfiguration = 4
         NumPanes = 2
         Configuration = "(H (1 [56] 3))"
      End
      Begin PaneConfiguration = 5
         NumPanes = 2
         Configuration = "(H (2 [66] 3))"
      End
      Begin PaneConfiguration = 6
         NumPanes = 2
         Configuration = "(H (4 [50] 3))"
      End
      Begin PaneConfiguration = 7
         NumPanes = 1
         Configuration = "(V (3))"
      End
      Begin PaneConfiguration = 8
         NumPanes = 3
         Configuration = "(H (1[56] 4[18] 2) )"
      End
      Begin PaneConfiguration = 9
         NumPanes = 2
         Configuration = "(H (1 [75] 4))"
      End
      Begin PaneConfiguration = 10
         NumPanes = 2
         Configuration = "(H (1[66] 2) )"
      End
      Begin PaneConfiguration = 11
         NumPanes = 2
         Configuration = "(H (4 [60] 2))"
      End
      Begin PaneConfiguration = 12
         NumPanes = 1
         Configuration = "(H (1) )"
      End
      Begin PaneConfiguration = 13
         NumPanes = 1
         Configuration = "(V (4))"
      End
      Begin PaneConfiguration = 14
         NumPanes = 1
         Configuration = "(V (2))"
      End
      ActivePaneConfig = 0
   End
   Begin DiagramPane = 
      Begin Origin = 
         Top = 0
         Left = 0
      End
      Begin Tables = 
         Begin Table = "customer"
            Begin Extent = 
               Top = 6
               Left = 38
               Bottom = 125
               Right = 199
            End
            DisplayFlags = 280
            TopColumn = 0
         End
         Begin Table = "FreeIssue"
            Begin Extent = 
               Top = 6
               Left = 237
               Bottom = 125
               Right = 397
            End
            DisplayFlags = 280
            TopColumn = 0
         End
         Begin Table = "FreeIssueTra"
            Begin Extent = 
               Top = 126
               Left = 38
               Bottom = 245
               Right = 198
            End
            DisplayFlags = 280
            TopColumn = 0
         End
         Begin Table = "STOCKMASTER"
            Begin Extent = 
               Top = 126
               Left = 236
               Bottom = 245
               Right = 400
            End
            DisplayFlags = 280
            TopColumn = 0
         End
      End
   End
   Begin SQLPane = 
   End
   Begin DataPane = 
      Begin ParameterDefaults = ""
      End
      Begin ColumnWidths = 9
         Width = 284
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
      End
   End
   Begin CriteriaPane = 
      Begin ColumnWidths = 11
         Column = 1440
         Alias = 900
         Table = 1170
         Output = 720
         Append = 1400
         NewValue = 1170
         SortType = 1350
         SortOrder = 1410
         GroupBy = 1350
         Filter = 1350
         Or = 1350
         Or = 1350
         Or = 1350
 ' , @level0type=N'SCHEMA',@level0name=N'dbo', @level1type=N'VIEW',@level1name=N'FreeIssueQuery'
GO
EXEC sys.sp_addextendedproperty @name=N'MS_DiagramPane2', @value=N'     End
   End
End
' , @level0type=N'SCHEMA',@level0name=N'dbo', @level1type=N'VIEW',@level1name=N'FreeIssueQuery'
GO
EXEC sys.sp_addextendedproperty @name=N'MS_DiagramPaneCount', @value=2 , @level0type=N'SCHEMA',@level0name=N'dbo', @level1type=N'VIEW',@level1name=N'FreeIssueQuery'
GO
EXEC sys.sp_addextendedproperty @name=N'MS_DiagramPane1', @value=N'[0E232FF0-B466-11cf-A24F-00AA00A3EFFF, 1.00]
Begin DesignProperties = 
   Begin PaneConfigurations = 
      Begin PaneConfiguration = 0
         NumPanes = 4
         Configuration = "(H (1[40] 4[20] 2[20] 3) )"
      End
      Begin PaneConfiguration = 1
         NumPanes = 3
         Configuration = "(H (1 [50] 4 [25] 3))"
      End
      Begin PaneConfiguration = 2
         NumPanes = 3
         Configuration = "(H (1 [50] 2 [25] 3))"
      End
      Begin PaneConfiguration = 3
         NumPanes = 3
         Configuration = "(H (4 [30] 2 [40] 3))"
      End
      Begin PaneConfiguration = 4
         NumPanes = 2
         Configuration = "(H (1 [56] 3))"
      End
      Begin PaneConfiguration = 5
         NumPanes = 2
         Configuration = "(H (2 [66] 3))"
      End
      Begin PaneConfiguration = 6
         NumPanes = 2
         Configuration = "(H (4 [50] 3))"
      End
      Begin PaneConfiguration = 7
         NumPanes = 1
         Configuration = "(V (3))"
      End
      Begin PaneConfiguration = 8
         NumPanes = 3
         Configuration = "(H (1[56] 4[18] 2) )"
      End
      Begin PaneConfiguration = 9
         NumPanes = 2
         Configuration = "(H (1 [75] 4))"
      End
      Begin PaneConfiguration = 10
         NumPanes = 2
         Configuration = "(H (1[66] 2) )"
      End
      Begin PaneConfiguration = 11
         NumPanes = 2
         Configuration = "(H (4 [60] 2))"
      End
      Begin PaneConfiguration = 12
         NumPanes = 1
         Configuration = "(H (1) )"
      End
      Begin PaneConfiguration = 13
         NumPanes = 1
         Configuration = "(V (4))"
      End
      Begin PaneConfiguration = 14
         NumPanes = 1
         Configuration = "(V (2))"
      End
      ActivePaneConfig = 0
   End
   Begin DiagramPane = 
      Begin Origin = 
         Top = 0
         Left = 0
      End
      Begin Tables = 
         Begin Table = "gren"
            Begin Extent = 
               Top = 6
               Left = 38
               Bottom = 125
               Right = 198
            End
            DisplayFlags = 280
            TopColumn = 0
         End
         Begin Table = "grentra"
            Begin Extent = 
               Top = 6
               Left = 236
               Bottom = 125
               Right = 396
            End
            DisplayFlags = 280
            TopColumn = 0
         End
         Begin Table = "STOCKMASTER"
            Begin Extent = 
               Top = 126
               Left = 38
               Bottom = 245
               Right = 202
            End
            DisplayFlags = 280
            TopColumn = 0
         End
      End
   End
   Begin SQLPane = 
   End
   Begin DataPane = 
      Begin ParameterDefaults = ""
      End
   End
   Begin CriteriaPane = 
      Begin ColumnWidths = 11
         Column = 1440
         Alias = 900
         Table = 1170
         Output = 720
         Append = 1400
         NewValue = 1170
         SortType = 1350
         SortOrder = 1410
         GroupBy = 1350
         Filter = 1350
         Or = 1350
         Or = 1350
         Or = 1350
      End
   End
End
' , @level0type=N'SCHEMA',@level0name=N'dbo', @level1type=N'VIEW',@level1name=N'grenQuery'
GO
EXEC sys.sp_addextendedproperty @name=N'MS_DiagramPaneCount', @value=1 , @level0type=N'SCHEMA',@level0name=N'dbo', @level1type=N'VIEW',@level1name=N'grenQuery'
GO
EXEC sys.sp_addextendedproperty @name=N'MS_DiagramPane1', @value=N'[0E232FF0-B466-11cf-A24F-00AA00A3EFFF, 1.00]
Begin DesignProperties = 
   Begin PaneConfigurations = 
      Begin PaneConfiguration = 0
         NumPanes = 4
         Configuration = "(H (1[40] 4[20] 2[20] 3) )"
      End
      Begin PaneConfiguration = 1
         NumPanes = 3
         Configuration = "(H (1 [50] 4 [25] 3))"
      End
      Begin PaneConfiguration = 2
         NumPanes = 3
         Configuration = "(H (1 [50] 2 [25] 3))"
      End
      Begin PaneConfiguration = 3
         NumPanes = 3
         Configuration = "(H (4 [30] 2 [40] 3))"
      End
      Begin PaneConfiguration = 4
         NumPanes = 2
         Configuration = "(H (1 [56] 3))"
      End
      Begin PaneConfiguration = 5
         NumPanes = 2
         Configuration = "(H (2 [66] 3))"
      End
      Begin PaneConfiguration = 6
         NumPanes = 2
         Configuration = "(H (4 [50] 3))"
      End
      Begin PaneConfiguration = 7
         NumPanes = 1
         Configuration = "(V (3))"
      End
      Begin PaneConfiguration = 8
         NumPanes = 3
         Configuration = "(H (1[56] 4[18] 2) )"
      End
      Begin PaneConfiguration = 9
         NumPanes = 2
         Configuration = "(H (1 [75] 4))"
      End
      Begin PaneConfiguration = 10
         NumPanes = 2
         Configuration = "(H (1[66] 2) )"
      End
      Begin PaneConfiguration = 11
         NumPanes = 2
         Configuration = "(H (4 [60] 2))"
      End
      Begin PaneConfiguration = 12
         NumPanes = 1
         Configuration = "(H (1) )"
      End
      Begin PaneConfiguration = 13
         NumPanes = 1
         Configuration = "(V (4))"
      End
      Begin PaneConfiguration = 14
         NumPanes = 1
         Configuration = "(V (2))"
      End
      ActivePaneConfig = 0
   End
   Begin DiagramPane = 
      Begin Origin = 
         Top = 0
         Left = 0
      End
      Begin Tables = 
         Begin Table = "suplier"
            Begin Extent = 
               Top = 6
               Left = 38
               Bottom = 125
               Right = 198
            End
            DisplayFlags = 280
            TopColumn = 0
         End
         Begin Table = "grn"
            Begin Extent = 
               Top = 6
               Left = 236
               Bottom = 125
               Right = 396
            End
            DisplayFlags = 280
            TopColumn = 7
         End
         Begin Table = "grntra"
            Begin Extent = 
               Top = 126
               Left = 38
               Bottom = 245
               Right = 198
            End
            DisplayFlags = 280
            TopColumn = 0
         End
         Begin Table = "catagory"
            Begin Extent = 
               Top = 126
               Left = 236
               Bottom = 245
               Right = 396
            End
            DisplayFlags = 280
            TopColumn = 0
         End
         Begin Table = "STOCKMASTER"
            Begin Extent = 
               Top = 246
               Left = 38
               Bottom = 365
               Right = 202
            End
            DisplayFlags = 280
            TopColumn = 0
         End
      End
   End
   Begin SQLPane = 
   End
   Begin DataPane = 
      Begin ParameterDefaults = ""
      End
      Begin ColumnWidths = 9
         Width = 284
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
      End
   End
   Begin CriteriaPane = 
      Begin ColumnWidths = 11
         Column = 1440
         Alias = 900
         ' , @level0type=N'SCHEMA',@level0name=N'dbo', @level1type=N'VIEW',@level1name=N'grnQuery'
GO
EXEC sys.sp_addextendedproperty @name=N'MS_DiagramPane2', @value=N'Table = 1170
         Output = 720
         Append = 1400
         NewValue = 1170
         SortType = 1350
         SortOrder = 1410
         GroupBy = 1350
         Filter = 1350
         Or = 1350
         Or = 1350
         Or = 1350
      End
   End
End
' , @level0type=N'SCHEMA',@level0name=N'dbo', @level1type=N'VIEW',@level1name=N'grnQuery'
GO
EXEC sys.sp_addextendedproperty @name=N'MS_DiagramPaneCount', @value=2 , @level0type=N'SCHEMA',@level0name=N'dbo', @level1type=N'VIEW',@level1name=N'grnQuery'
GO
EXEC sys.sp_addextendedproperty @name=N'MS_DiagramPane1', @value=N'[0E232FF0-B466-11cf-A24F-00AA00A3EFFF, 1.00]
Begin DesignProperties = 
   Begin PaneConfigurations = 
      Begin PaneConfiguration = 0
         NumPanes = 4
         Configuration = "(H (1[12] 4[27] 2[42] 3) )"
      End
      Begin PaneConfiguration = 1
         NumPanes = 3
         Configuration = "(H (1 [50] 4 [25] 3))"
      End
      Begin PaneConfiguration = 2
         NumPanes = 3
         Configuration = "(H (1 [50] 2 [25] 3))"
      End
      Begin PaneConfiguration = 3
         NumPanes = 3
         Configuration = "(H (4 [30] 2 [40] 3))"
      End
      Begin PaneConfiguration = 4
         NumPanes = 2
         Configuration = "(H (1 [56] 3))"
      End
      Begin PaneConfiguration = 5
         NumPanes = 2
         Configuration = "(H (2 [66] 3))"
      End
      Begin PaneConfiguration = 6
         NumPanes = 2
         Configuration = "(H (4 [50] 3))"
      End
      Begin PaneConfiguration = 7
         NumPanes = 1
         Configuration = "(V (3))"
      End
      Begin PaneConfiguration = 8
         NumPanes = 3
         Configuration = "(H (1[56] 4[18] 2) )"
      End
      Begin PaneConfiguration = 9
         NumPanes = 2
         Configuration = "(H (1 [75] 4))"
      End
      Begin PaneConfiguration = 10
         NumPanes = 2
         Configuration = "(H (1[66] 2) )"
      End
      Begin PaneConfiguration = 11
         NumPanes = 2
         Configuration = "(H (4 [60] 2))"
      End
      Begin PaneConfiguration = 12
         NumPanes = 1
         Configuration = "(H (1) )"
      End
      Begin PaneConfiguration = 13
         NumPanes = 1
         Configuration = "(V (4))"
      End
      Begin PaneConfiguration = 14
         NumPanes = 1
         Configuration = "(V (2))"
      End
      ActivePaneConfig = 0
   End
   Begin DiagramPane = 
      Begin Origin = 
         Top = 0
         Left = 0
      End
      Begin Tables = 
         Begin Table = "customer"
            Begin Extent = 
               Top = 6
               Left = 38
               Bottom = 125
               Right = 199
            End
            DisplayFlags = 280
            TopColumn = 0
         End
         Begin Table = "gtn"
            Begin Extent = 
               Top = 6
               Left = 237
               Bottom = 125
               Right = 397
            End
            DisplayFlags = 280
            TopColumn = 0
         End
         Begin Table = "gtntra"
            Begin Extent = 
               Top = 126
               Left = 38
               Bottom = 245
               Right = 198
            End
            DisplayFlags = 280
            TopColumn = 0
         End
         Begin Table = "STOCKMASTER"
            Begin Extent = 
               Top = 126
               Left = 236
               Bottom = 245
               Right = 400
            End
            DisplayFlags = 280
            TopColumn = 0
         End
      End
   End
   Begin SQLPane = 
   End
   Begin DataPane = 
      Begin ParameterDefaults = ""
      End
      Begin ColumnWidths = 56
         Width = 284
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
 ' , @level0type=N'SCHEMA',@level0name=N'dbo', @level1type=N'VIEW',@level1name=N'gtnQuery'
GO
EXEC sys.sp_addextendedproperty @name=N'MS_DiagramPane2', @value=N'        Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
      End
   End
   Begin CriteriaPane = 
      Begin ColumnWidths = 11
         Column = 1440
         Alias = 3300
         Table = 1170
         Output = 720
         Append = 1400
         NewValue = 1170
         SortType = 1350
         SortOrder = 1410
         GroupBy = 1350
         Filter = 1350
         Or = 1350
         Or = 1350
         Or = 1350
      End
   End
End
' , @level0type=N'SCHEMA',@level0name=N'dbo', @level1type=N'VIEW',@level1name=N'gtnQuery'
GO
EXEC sys.sp_addextendedproperty @name=N'MS_DiagramPaneCount', @value=2 , @level0type=N'SCHEMA',@level0name=N'dbo', @level1type=N'VIEW',@level1name=N'gtnQuery'
GO
EXEC sys.sp_addextendedproperty @name=N'MS_DiagramPane1', @value=N'[0E232FF0-B466-11cf-A24F-00AA00A3EFFF, 1.00]
Begin DesignProperties = 
   Begin PaneConfigurations = 
      Begin PaneConfiguration = 0
         NumPanes = 4
         Configuration = "(H (1[40] 4[20] 2[20] 3) )"
      End
      Begin PaneConfiguration = 1
         NumPanes = 3
         Configuration = "(H (1 [50] 4 [25] 3))"
      End
      Begin PaneConfiguration = 2
         NumPanes = 3
         Configuration = "(H (1 [50] 2 [25] 3))"
      End
      Begin PaneConfiguration = 3
         NumPanes = 3
         Configuration = "(H (4 [30] 2 [40] 3))"
      End
      Begin PaneConfiguration = 4
         NumPanes = 2
         Configuration = "(H (1 [56] 3))"
      End
      Begin PaneConfiguration = 5
         NumPanes = 2
         Configuration = "(H (2 [66] 3))"
      End
      Begin PaneConfiguration = 6
         NumPanes = 2
         Configuration = "(H (4 [50] 3))"
      End
      Begin PaneConfiguration = 7
         NumPanes = 1
         Configuration = "(V (3))"
      End
      Begin PaneConfiguration = 8
         NumPanes = 3
         Configuration = "(H (1[56] 4[18] 2) )"
      End
      Begin PaneConfiguration = 9
         NumPanes = 2
         Configuration = "(H (1 [75] 4))"
      End
      Begin PaneConfiguration = 10
         NumPanes = 2
         Configuration = "(H (1[66] 2) )"
      End
      Begin PaneConfiguration = 11
         NumPanes = 2
         Configuration = "(H (4 [60] 2))"
      End
      Begin PaneConfiguration = 12
         NumPanes = 1
         Configuration = "(H (1) )"
      End
      Begin PaneConfiguration = 13
         NumPanes = 1
         Configuration = "(V (4))"
      End
      Begin PaneConfiguration = 14
         NumPanes = 1
         Configuration = "(V (2))"
      End
      ActivePaneConfig = 0
   End
   Begin DiagramPane = 
      Begin Origin = 
         Top = 0
         Left = 0
      End
      Begin Tables = 
         Begin Table = "customer"
            Begin Extent = 
               Top = 0
               Left = 511
               Bottom = 205
               Right = 672
            End
            DisplayFlags = 280
            TopColumn = 12
         End
         Begin Table = "invoice"
            Begin Extent = 
               Top = 6
               Left = 237
               Bottom = 198
               Right = 397
            End
            DisplayFlags = 280
            TopColumn = 7
         End
      End
   End
   Begin SQLPane = 
   End
   Begin DataPane = 
      Begin ParameterDefaults = ""
      End
      Begin ColumnWidths = 9
         Width = 284
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
      End
   End
   Begin CriteriaPane = 
      Begin ColumnWidths = 11
         Column = 1440
         Alias = 900
         Table = 1170
         Output = 720
         Append = 1400
         NewValue = 1170
         SortType = 1350
         SortOrder = 1410
         GroupBy = 1350
         Filter = 1350
         Or = 1350
         Or = 1350
         Or = 1350
      End
   End
End
' , @level0type=N'SCHEMA',@level0name=N'dbo', @level1type=N'VIEW',@level1name=N'InvoiceHead'
GO
EXEC sys.sp_addextendedproperty @name=N'MS_DiagramPaneCount', @value=1 , @level0type=N'SCHEMA',@level0name=N'dbo', @level1type=N'VIEW',@level1name=N'InvoiceHead'
GO
EXEC sys.sp_addextendedproperty @name=N'MS_DiagramPane1', @value=N'[0E232FF0-B466-11cf-A24F-00AA00A3EFFF, 1.00]
Begin DesignProperties = 
   Begin PaneConfigurations = 
      Begin PaneConfiguration = 0
         NumPanes = 4
         Configuration = "(H (1[42] 4[20] 2[9] 3) )"
      End
      Begin PaneConfiguration = 1
         NumPanes = 3
         Configuration = "(H (1 [50] 4 [25] 3))"
      End
      Begin PaneConfiguration = 2
         NumPanes = 3
         Configuration = "(H (1 [50] 2 [25] 3))"
      End
      Begin PaneConfiguration = 3
         NumPanes = 3
         Configuration = "(H (4 [30] 2 [40] 3))"
      End
      Begin PaneConfiguration = 4
         NumPanes = 2
         Configuration = "(H (1 [56] 3))"
      End
      Begin PaneConfiguration = 5
         NumPanes = 2
         Configuration = "(H (2 [66] 3))"
      End
      Begin PaneConfiguration = 6
         NumPanes = 2
         Configuration = "(H (4 [50] 3))"
      End
      Begin PaneConfiguration = 7
         NumPanes = 1
         Configuration = "(V (3))"
      End
      Begin PaneConfiguration = 8
         NumPanes = 3
         Configuration = "(H (1[56] 4[18] 2) )"
      End
      Begin PaneConfiguration = 9
         NumPanes = 2
         Configuration = "(H (1 [75] 4))"
      End
      Begin PaneConfiguration = 10
         NumPanes = 2
         Configuration = "(H (1[66] 2) )"
      End
      Begin PaneConfiguration = 11
         NumPanes = 2
         Configuration = "(H (4 [60] 2))"
      End
      Begin PaneConfiguration = 12
         NumPanes = 1
         Configuration = "(H (1) )"
      End
      Begin PaneConfiguration = 13
         NumPanes = 1
         Configuration = "(V (4))"
      End
      Begin PaneConfiguration = 14
         NumPanes = 1
         Configuration = "(V (2))"
      End
      ActivePaneConfig = 0
   End
   Begin DiagramPane = 
      Begin Origin = 
         Top = -384
         Left = 0
      End
      Begin Tables = 
         Begin Table = "vwJobGroupSummary"
            Begin Extent = 
               Top = 6
               Left = 878
               Bottom = 95
               Right = 1038
            End
            DisplayFlags = 280
            TopColumn = 0
         End
         Begin Table = "workers_3"
            Begin Extent = 
               Top = 6
               Left = 38
               Bottom = 125
               Right = 198
            End
            DisplayFlags = 280
            TopColumn = 0
         End
         Begin Table = "workers_4"
            Begin Extent = 
               Top = 6
               Left = 236
               Bottom = 125
               Right = 396
            End
            DisplayFlags = 280
            TopColumn = 0
         End
         Begin Table = "invtra"
            Begin Extent = 
               Top = 0
               Left = 680
               Bottom = 187
               Right = 840
            End
            DisplayFlags = 280
            TopColumn = 13
         End
         Begin Table = "workers_2"
            Begin Extent = 
               Top = 216
               Left = 236
               Bottom = 335
               Right = 396
            End
            DisplayFlags = 280
            TopColumn = 0
         End
         Begin Table = "invoice"
            Begin Extent = 
               Top = 25
               Left = 442
               Bottom = 210
               Right = 602
            End
            DisplayFlags = 280
            TopColumn = 1
         End
         Begin Table = "workers_1"
            Begin Extent = 
               Top = 246
               Left = 38
               Bottom = 365
               Right = 198
            End
            Dis' , @level0type=N'SCHEMA',@level0name=N'dbo', @level1type=N'VIEW',@level1name=N'InvoiceQuery'
GO
EXEC sys.sp_addextendedproperty @name=N'MS_DiagramPane2', @value=N'playFlags = 280
            TopColumn = 0
         End
         Begin Table = "suplier"
            Begin Extent = 
               Top = 6
               Left = 38
               Bottom = 125
               Right = 198
            End
            DisplayFlags = 280
            TopColumn = 0
         End
         Begin Table = "STOCKMASTER"
            Begin Extent = 
               Top = 6
               Left = 236
               Bottom = 216
               Right = 400
            End
            DisplayFlags = 280
            TopColumn = 37
         End
         Begin Table = "catagory"
            Begin Extent = 
               Top = 126
               Left = 38
               Bottom = 245
               Right = 198
            End
            DisplayFlags = 280
            TopColumn = 0
         End
         Begin Table = "Model"
            Begin Extent = 
               Top = 366
               Left = 38
               Bottom = 470
               Right = 198
            End
            DisplayFlags = 280
            TopColumn = 0
         End
         Begin Table = "CusCategory"
            Begin Extent = 
               Top = 140
               Left = 38
               Bottom = 229
               Right = 198
            End
            DisplayFlags = 280
            TopColumn = 0
         End
         Begin Table = "customer"
            Begin Extent = 
               Top = 366
               Left = 236
               Bottom = 596
               Right = 397
            End
            DisplayFlags = 280
            TopColumn = 19
         End
         Begin Table = "Brand"
            Begin Extent = 
               Top = 474
               Left = 38
               Bottom = 578
               Right = 198
            End
            DisplayFlags = 280
            TopColumn = 0
         End
      End
   End
   Begin SQLPane = 
   End
   Begin DataPane = 
      Begin ParameterDefaults = ""
      End
      Begin ColumnWidths = 10
         Width = 284
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
      End
   End
   Begin CriteriaPane = 
      Begin ColumnWidths = 11
         Column = 1440
         Alias = 900
         Table = 1170
         Output = 720
         Append = 1400
         NewValue = 1170
         SortType = 1350
         SortOrder = 1410
         GroupBy = 1350
         Filter = 1350
         Or = 1350
         Or = 1350
         Or = 1350
      End
   End
End
' , @level0type=N'SCHEMA',@level0name=N'dbo', @level1type=N'VIEW',@level1name=N'InvoiceQuery'
GO
EXEC sys.sp_addextendedproperty @name=N'MS_DiagramPaneCount', @value=2 , @level0type=N'SCHEMA',@level0name=N'dbo', @level1type=N'VIEW',@level1name=N'InvoiceQuery'
GO
EXEC sys.sp_addextendedproperty @name=N'MS_DiagramPane1', @value=N'[0E232FF0-B466-11cf-A24F-00AA00A3EFFF, 1.00]
Begin DesignProperties = 
   Begin PaneConfigurations = 
      Begin PaneConfiguration = 0
         NumPanes = 4
         Configuration = "(H (1[41] 4[20] 2[20] 3) )"
      End
      Begin PaneConfiguration = 1
         NumPanes = 3
         Configuration = "(H (1 [50] 4 [25] 3))"
      End
      Begin PaneConfiguration = 2
         NumPanes = 3
         Configuration = "(H (1 [50] 2 [25] 3))"
      End
      Begin PaneConfiguration = 3
         NumPanes = 3
         Configuration = "(H (4 [30] 2 [40] 3))"
      End
      Begin PaneConfiguration = 4
         NumPanes = 2
         Configuration = "(H (1 [56] 3))"
      End
      Begin PaneConfiguration = 5
         NumPanes = 2
         Configuration = "(H (2 [66] 3))"
      End
      Begin PaneConfiguration = 6
         NumPanes = 2
         Configuration = "(H (4 [50] 3))"
      End
      Begin PaneConfiguration = 7
         NumPanes = 1
         Configuration = "(V (3))"
      End
      Begin PaneConfiguration = 8
         NumPanes = 3
         Configuration = "(H (1[56] 4[18] 2) )"
      End
      Begin PaneConfiguration = 9
         NumPanes = 2
         Configuration = "(H (1 [75] 4))"
      End
      Begin PaneConfiguration = 10
         NumPanes = 2
         Configuration = "(H (1[66] 2) )"
      End
      Begin PaneConfiguration = 11
         NumPanes = 2
         Configuration = "(H (4 [60] 2))"
      End
      Begin PaneConfiguration = 12
         NumPanes = 1
         Configuration = "(H (1) )"
      End
      Begin PaneConfiguration = 13
         NumPanes = 1
         Configuration = "(V (4))"
      End
      Begin PaneConfiguration = 14
         NumPanes = 1
         Configuration = "(V (2))"
      End
      ActivePaneConfig = 0
   End
   Begin DiagramPane = 
      Begin Origin = 
         Top = 0
         Left = 0
      End
      Begin Tables = 
         Begin Table = "Brand"
            Begin Extent = 
               Top = 366
               Left = 38
               Bottom = 470
               Right = 198
            End
            DisplayFlags = 280
            TopColumn = 0
         End
         Begin Table = "STOCKMASTER"
            Begin Extent = 
               Top = 30
               Left = 651
               Bottom = 216
               Right = 815
            End
            DisplayFlags = 280
            TopColumn = 0
         End
         Begin Table = "suplier"
            Begin Extent = 
               Top = 246
               Left = 38
               Bottom = 365
               Right = 198
            End
            DisplayFlags = 280
            TopColumn = 0
         End
         Begin Table = "vwJobGroupSummary"
            Begin Extent = 
               Top = 6
               Left = 853
               Bottom = 95
               Right = 1013
            End
            DisplayFlags = 280
            TopColumn = 0
         End
         Begin Table = "invtra"
            Begin Extent = 
               Top = 10
               Left = 423
               Bottom = 154
               Right = 583
            End
            DisplayFlags = 280
            TopColumn = 16
         End
         Begin Table = "invoice"
            Begin Extent = 
               Top = 6
               Left = 38
               Bottom = 216
               Right = 198
            End
            DisplayFlags = 280
            TopColumn = 14
         End
         Begin Table = "workers"
            Begin Extent = 
               Top = 6
               Left = 236
               Bottom = 125
               Right = 396
            End
            DisplayFla' , @level0type=N'SCHEMA',@level0name=N'dbo', @level1type=N'VIEW',@level1name=N'invoiceTmpQuery'
GO
EXEC sys.sp_addextendedproperty @name=N'MS_DiagramPane2', @value=N'gs = 280
            TopColumn = 0
         End
         Begin Table = "Model"
            Begin Extent = 
               Top = 246
               Left = 236
               Bottom = 350
               Right = 396
            End
            DisplayFlags = 280
            TopColumn = 0
         End
         Begin Table = "customer"
            Begin Extent = 
               Top = 347
               Left = 904
               Bottom = 466
               Right = 1065
            End
            DisplayFlags = 280
            TopColumn = 26
         End
         Begin Table = "CusCategory"
            Begin Extent = 
               Top = 6
               Left = 38
               Bottom = 95
               Right = 198
            End
            DisplayFlags = 280
            TopColumn = 0
         End
      End
   End
   Begin SQLPane = 
   End
   Begin DataPane = 
      Begin ParameterDefaults = ""
      End
      Begin ColumnWidths = 79
         Width = 284
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
      End
   End
   Begin CriteriaPane = 
      Begin ColumnWidths = 11
         Column = 1440
         Alias = 900
         Table = 1170
         Output = 720
         Append = 1400
         NewValue = 1170
         SortType = 1350
         SortOrder = 1410
         GroupBy = 1350
         Filter = 1350
         Or = 1350
         Or = 1350
         Or = 1350
      End
   End
End
' , @level0type=N'SCHEMA',@level0name=N'dbo', @level1type=N'VIEW',@level1name=N'invoiceTmpQuery'
GO
EXEC sys.sp_addextendedproperty @name=N'MS_DiagramPaneCount', @value=2 , @level0type=N'SCHEMA',@level0name=N'dbo', @level1type=N'VIEW',@level1name=N'invoiceTmpQuery'
GO
EXEC sys.sp_addextendedproperty @name=N'MS_DiagramPane1', @value=N'[0E232FF0-B466-11cf-A24F-00AA00A3EFFF, 1.00]
Begin DesignProperties = 
   Begin PaneConfigurations = 
      Begin PaneConfiguration = 0
         NumPanes = 4
         Configuration = "(H (1[40] 4[20] 2[20] 3) )"
      End
      Begin PaneConfiguration = 1
         NumPanes = 3
         Configuration = "(H (1 [50] 4 [25] 3))"
      End
      Begin PaneConfiguration = 2
         NumPanes = 3
         Configuration = "(H (1 [50] 2 [25] 3))"
      End
      Begin PaneConfiguration = 3
         NumPanes = 3
         Configuration = "(H (4 [30] 2 [40] 3))"
      End
      Begin PaneConfiguration = 4
         NumPanes = 2
         Configuration = "(H (1 [56] 3))"
      End
      Begin PaneConfiguration = 5
         NumPanes = 2
         Configuration = "(H (2 [66] 3))"
      End
      Begin PaneConfiguration = 6
         NumPanes = 2
         Configuration = "(H (4 [50] 3))"
      End
      Begin PaneConfiguration = 7
         NumPanes = 1
         Configuration = "(V (3))"
      End
      Begin PaneConfiguration = 8
         NumPanes = 3
         Configuration = "(H (1[56] 4[18] 2) )"
      End
      Begin PaneConfiguration = 9
         NumPanes = 2
         Configuration = "(H (1 [75] 4))"
      End
      Begin PaneConfiguration = 10
         NumPanes = 2
         Configuration = "(H (1[66] 2) )"
      End
      Begin PaneConfiguration = 11
         NumPanes = 2
         Configuration = "(H (4 [60] 2))"
      End
      Begin PaneConfiguration = 12
         NumPanes = 1
         Configuration = "(H (1) )"
      End
      Begin PaneConfiguration = 13
         NumPanes = 1
         Configuration = "(V (4))"
      End
      Begin PaneConfiguration = 14
         NumPanes = 1
         Configuration = "(V (2))"
      End
      ActivePaneConfig = 0
   End
   Begin DiagramPane = 
      Begin Origin = 
         Top = 0
         Left = 0
      End
      Begin Tables = 
         Begin Table = "Model"
            Begin Extent = 
               Top = 6
               Left = 38
               Bottom = 110
               Right = 198
            End
            DisplayFlags = 280
            TopColumn = 0
         End
         Begin Table = "CusCategory"
            Begin Extent = 
               Top = 6
               Left = 236
               Bottom = 95
               Right = 396
            End
            DisplayFlags = 280
            TopColumn = 0
         End
         Begin Table = "customer"
            Begin Extent = 
               Top = 6
               Left = 434
               Bottom = 125
               Right = 595
            End
            DisplayFlags = 280
            TopColumn = 0
         End
         Begin Table = "suplier"
            Begin Extent = 
               Top = 6
               Left = 633
               Bottom = 125
               Right = 793
            End
            DisplayFlags = 280
            TopColumn = 0
         End
         Begin Table = "STOCKMASTER"
            Begin Extent = 
               Top = 6
               Left = 831
               Bottom = 125
               Right = 995
            End
            DisplayFlags = 280
            TopColumn = 0
         End
         Begin Table = "catagory"
            Begin Extent = 
               Top = 96
               Left = 236
               Bottom = 215
               Right = 396
            End
            DisplayFlags = 280
            TopColumn = 0
         End
         Begin Table = "TmpInvoice"
            Begin Extent = 
               Top = 114
               Left = 38
               Bottom = 233
               Right = 198
            End
            DisplayFlags = ' , @level0type=N'SCHEMA',@level0name=N'dbo', @level1type=N'VIEW',@level1name=N'TmpInvoiceQuery'
GO
EXEC sys.sp_addextendedproperty @name=N'MS_DiagramPane2', @value=N'280
            TopColumn = 0
         End
         Begin Table = "workers"
            Begin Extent = 
               Top = 126
               Left = 434
               Bottom = 245
               Right = 594
            End
            DisplayFlags = 280
            TopColumn = 0
         End
         Begin Table = "TmpInvTra"
            Begin Extent = 
               Top = 126
               Left = 632
               Bottom = 245
               Right = 792
            End
            DisplayFlags = 280
            TopColumn = 0
         End
         Begin Table = "Brand"
            Begin Extent = 
               Top = 126
               Left = 830
               Bottom = 230
               Right = 990
            End
            DisplayFlags = 280
            TopColumn = 0
         End
      End
   End
   Begin SQLPane = 
   End
   Begin DataPane = 
      Begin ParameterDefaults = ""
      End
      Begin ColumnWidths = 9
         Width = 284
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
      End
   End
   Begin CriteriaPane = 
      Begin ColumnWidths = 11
         Column = 1440
         Alias = 900
         Table = 1170
         Output = 720
         Append = 1400
         NewValue = 1170
         SortType = 1350
         SortOrder = 1410
         GroupBy = 1350
         Filter = 1350
         Or = 1350
         Or = 1350
         Or = 1350
      End
   End
End
' , @level0type=N'SCHEMA',@level0name=N'dbo', @level1type=N'VIEW',@level1name=N'TmpInvoiceQuery'
GO
EXEC sys.sp_addextendedproperty @name=N'MS_DiagramPaneCount', @value=2 , @level0type=N'SCHEMA',@level0name=N'dbo', @level1type=N'VIEW',@level1name=N'TmpInvoiceQuery'
GO
EXEC sys.sp_addextendedproperty @name=N'MS_DiagramPane1', @value=N'[0E232FF0-B466-11cf-A24F-00AA00A3EFFF, 1.00]
Begin DesignProperties = 
   Begin PaneConfigurations = 
      Begin PaneConfiguration = 0
         NumPanes = 4
         Configuration = "(H (1[40] 4[20] 2[20] 3) )"
      End
      Begin PaneConfiguration = 1
         NumPanes = 3
         Configuration = "(H (1 [50] 4 [25] 3))"
      End
      Begin PaneConfiguration = 2
         NumPanes = 3
         Configuration = "(H (1 [50] 2 [25] 3))"
      End
      Begin PaneConfiguration = 3
         NumPanes = 3
         Configuration = "(H (4 [30] 2 [40] 3))"
      End
      Begin PaneConfiguration = 4
         NumPanes = 2
         Configuration = "(H (1 [56] 3))"
      End
      Begin PaneConfiguration = 5
         NumPanes = 2
         Configuration = "(H (2 [66] 3))"
      End
      Begin PaneConfiguration = 6
         NumPanes = 2
         Configuration = "(H (4 [50] 3))"
      End
      Begin PaneConfiguration = 7
         NumPanes = 1
         Configuration = "(V (3))"
      End
      Begin PaneConfiguration = 8
         NumPanes = 3
         Configuration = "(H (1[56] 4[18] 2) )"
      End
      Begin PaneConfiguration = 9
         NumPanes = 2
         Configuration = "(H (1 [75] 4))"
      End
      Begin PaneConfiguration = 10
         NumPanes = 2
         Configuration = "(H (1[66] 2) )"
      End
      Begin PaneConfiguration = 11
         NumPanes = 2
         Configuration = "(H (4 [60] 2))"
      End
      Begin PaneConfiguration = 12
         NumPanes = 1
         Configuration = "(H (1) )"
      End
      Begin PaneConfiguration = 13
         NumPanes = 1
         Configuration = "(V (4))"
      End
      Begin PaneConfiguration = 14
         NumPanes = 1
         Configuration = "(V (2))"
      End
      ActivePaneConfig = 0
   End
   Begin DiagramPane = 
      Begin Origin = 
         Top = 0
         Left = 0
      End
      Begin Tables = 
         Begin Table = "invtra"
            Begin Extent = 
               Top = 6
               Left = 38
               Bottom = 216
               Right = 198
            End
            DisplayFlags = 280
            TopColumn = 7
         End
         Begin Table = "STOCKMASTER"
            Begin Extent = 
               Top = 6
               Left = 236
               Bottom = 125
               Right = 400
            End
            DisplayFlags = 280
            TopColumn = 0
         End
      End
   End
   Begin SQLPane = 
   End
   Begin DataPane = 
      Begin ParameterDefaults = ""
      End
      Begin ColumnWidths = 9
         Width = 284
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
      End
   End
   Begin CriteriaPane = 
      Begin ColumnWidths = 11
         Column = 1440
         Alias = 900
         Table = 1170
         Output = 720
         Append = 1400
         NewValue = 1170
         SortType = 1350
         SortOrder = 1410
         GroupBy = 1350
         Filter = 1350
         Or = 1350
         Or = 1350
         Or = 1350
      End
   End
End
' , @level0type=N'SCHEMA',@level0name=N'dbo', @level1type=N'VIEW',@level1name=N'Vw_InvTra'
GO
EXEC sys.sp_addextendedproperty @name=N'MS_DiagramPaneCount', @value=1 , @level0type=N'SCHEMA',@level0name=N'dbo', @level1type=N'VIEW',@level1name=N'Vw_InvTra'
GO
EXEC sys.sp_addextendedproperty @name=N'MS_DiagramPane1', @value=N'[0E232FF0-B466-11cf-A24F-00AA00A3EFFF, 1.00]
Begin DesignProperties = 
   Begin PaneConfigurations = 
      Begin PaneConfiguration = 0
         NumPanes = 4
         Configuration = "(H (1[40] 4[20] 2[20] 3) )"
      End
      Begin PaneConfiguration = 1
         NumPanes = 3
         Configuration = "(H (1 [50] 4 [25] 3))"
      End
      Begin PaneConfiguration = 2
         NumPanes = 3
         Configuration = "(H (1 [50] 2 [25] 3))"
      End
      Begin PaneConfiguration = 3
         NumPanes = 3
         Configuration = "(H (4 [30] 2 [40] 3))"
      End
      Begin PaneConfiguration = 4
         NumPanes = 2
         Configuration = "(H (1 [56] 3))"
      End
      Begin PaneConfiguration = 5
         NumPanes = 2
         Configuration = "(H (2 [66] 3))"
      End
      Begin PaneConfiguration = 6
         NumPanes = 2
         Configuration = "(H (4 [50] 3))"
      End
      Begin PaneConfiguration = 7
         NumPanes = 1
         Configuration = "(V (3))"
      End
      Begin PaneConfiguration = 8
         NumPanes = 3
         Configuration = "(H (1[56] 4[18] 2) )"
      End
      Begin PaneConfiguration = 9
         NumPanes = 2
         Configuration = "(H (1 [75] 4))"
      End
      Begin PaneConfiguration = 10
         NumPanes = 2
         Configuration = "(H (1[66] 2) )"
      End
      Begin PaneConfiguration = 11
         NumPanes = 2
         Configuration = "(H (4 [60] 2))"
      End
      Begin PaneConfiguration = 12
         NumPanes = 1
         Configuration = "(H (1) )"
      End
      Begin PaneConfiguration = 13
         NumPanes = 1
         Configuration = "(V (4))"
      End
      Begin PaneConfiguration = 14
         NumPanes = 1
         Configuration = "(V (2))"
      End
      ActivePaneConfig = 0
   End
   Begin DiagramPane = 
      Begin Origin = 
         Top = 0
         Left = 0
      End
      Begin Tables = 
         Begin Table = "invtra"
            Begin Extent = 
               Top = 6
               Left = 38
               Bottom = 172
               Right = 198
            End
            DisplayFlags = 280
            TopColumn = 10
         End
         Begin Table = "STOCKMASTER"
            Begin Extent = 
               Top = 6
               Left = 236
               Bottom = 125
               Right = 400
            End
            DisplayFlags = 280
            TopColumn = 0
         End
      End
   End
   Begin SQLPane = 
   End
   Begin DataPane = 
      Begin ParameterDefaults = ""
      End
      Begin ColumnWidths = 9
         Width = 284
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
      End
   End
   Begin CriteriaPane = 
      Begin ColumnWidths = 11
         Column = 1440
         Alias = 900
         Table = 1170
         Output = 720
         Append = 1400
         NewValue = 1170
         SortType = 1350
         SortOrder = 1410
         GroupBy = 1350
         Filter = 1350
         Or = 1350
         Or = 1350
         Or = 1350
      End
   End
End
' , @level0type=N'SCHEMA',@level0name=N'dbo', @level1type=N'VIEW',@level1name=N'Vw_InvTraTmp'
GO
EXEC sys.sp_addextendedproperty @name=N'MS_DiagramPaneCount', @value=1 , @level0type=N'SCHEMA',@level0name=N'dbo', @level1type=N'VIEW',@level1name=N'Vw_InvTraTmp'
GO
EXEC sys.sp_addextendedproperty @name=N'MS_DiagramPane1', @value=N'[0E232FF0-B466-11cf-A24F-00AA00A3EFFF, 1.00]
Begin DesignProperties = 
   Begin PaneConfigurations = 
      Begin PaneConfiguration = 0
         NumPanes = 4
         Configuration = "(H (1[40] 4[20] 2[20] 3) )"
      End
      Begin PaneConfiguration = 1
         NumPanes = 3
         Configuration = "(H (1 [50] 4 [25] 3))"
      End
      Begin PaneConfiguration = 2
         NumPanes = 3
         Configuration = "(H (1 [50] 2 [25] 3))"
      End
      Begin PaneConfiguration = 3
         NumPanes = 3
         Configuration = "(H (4 [30] 2 [40] 3))"
      End
      Begin PaneConfiguration = 4
         NumPanes = 2
         Configuration = "(H (1 [56] 3))"
      End
      Begin PaneConfiguration = 5
         NumPanes = 2
         Configuration = "(H (2 [66] 3))"
      End
      Begin PaneConfiguration = 6
         NumPanes = 2
         Configuration = "(H (4 [50] 3))"
      End
      Begin PaneConfiguration = 7
         NumPanes = 1
         Configuration = "(V (3))"
      End
      Begin PaneConfiguration = 8
         NumPanes = 3
         Configuration = "(H (1[56] 4[18] 2) )"
      End
      Begin PaneConfiguration = 9
         NumPanes = 2
         Configuration = "(H (1 [75] 4))"
      End
      Begin PaneConfiguration = 10
         NumPanes = 2
         Configuration = "(H (1[66] 2) )"
      End
      Begin PaneConfiguration = 11
         NumPanes = 2
         Configuration = "(H (4 [60] 2))"
      End
      Begin PaneConfiguration = 12
         NumPanes = 1
         Configuration = "(H (1) )"
      End
      Begin PaneConfiguration = 13
         NumPanes = 1
         Configuration = "(V (4))"
      End
      Begin PaneConfiguration = 14
         NumPanes = 1
         Configuration = "(V (2))"
      End
      ActivePaneConfig = 0
   End
   Begin DiagramPane = 
      Begin Origin = 
         Top = 0
         Left = 0
      End
      Begin Tables = 
         Begin Table = "Bank"
            Begin Extent = 
               Top = 6
               Left = 38
               Bottom = 125
               Right = 198
            End
            DisplayFlags = 280
            TopColumn = 0
         End
         Begin Table = "BankDeposit"
            Begin Extent = 
               Top = 6
               Left = 236
               Bottom = 201
               Right = 407
            End
            DisplayFlags = 280
            TopColumn = 0
         End
      End
   End
   Begin SQLPane = 
   End
   Begin DataPane = 
      Begin ParameterDefaults = ""
      End
      Begin ColumnWidths = 9
         Width = 284
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
      End
   End
   Begin CriteriaPane = 
      Begin ColumnWidths = 11
         Column = 1440
         Alias = 900
         Table = 1170
         Output = 720
         Append = 1400
         NewValue = 1170
         SortType = 1350
         SortOrder = 1410
         GroupBy = 1350
         Filter = 1350
         Or = 1350
         Or = 1350
         Or = 1350
      End
   End
End
' , @level0type=N'SCHEMA',@level0name=N'dbo', @level1type=N'VIEW',@level1name=N'vwBankDeposit'
GO
EXEC sys.sp_addextendedproperty @name=N'MS_DiagramPaneCount', @value=1 , @level0type=N'SCHEMA',@level0name=N'dbo', @level1type=N'VIEW',@level1name=N'vwBankDeposit'
GO
EXEC sys.sp_addextendedproperty @name=N'MS_DiagramPane1', @value=N'[0E232FF0-B466-11cf-A24F-00AA00A3EFFF, 1.00]
Begin DesignProperties = 
   Begin PaneConfigurations = 
      Begin PaneConfiguration = 0
         NumPanes = 4
         Configuration = "(H (1[36] 4[25] 2[12] 3) )"
      End
      Begin PaneConfiguration = 1
         NumPanes = 3
         Configuration = "(H (1 [50] 4 [25] 3))"
      End
      Begin PaneConfiguration = 2
         NumPanes = 3
         Configuration = "(H (1 [50] 2 [25] 3))"
      End
      Begin PaneConfiguration = 3
         NumPanes = 3
         Configuration = "(H (4 [30] 2 [40] 3))"
      End
      Begin PaneConfiguration = 4
         NumPanes = 2
         Configuration = "(H (1 [56] 3))"
      End
      Begin PaneConfiguration = 5
         NumPanes = 2
         Configuration = "(H (2 [66] 3))"
      End
      Begin PaneConfiguration = 6
         NumPanes = 2
         Configuration = "(H (4 [50] 3))"
      End
      Begin PaneConfiguration = 7
         NumPanes = 1
         Configuration = "(V (3))"
      End
      Begin PaneConfiguration = 8
         NumPanes = 3
         Configuration = "(H (1[56] 4[18] 2) )"
      End
      Begin PaneConfiguration = 9
         NumPanes = 2
         Configuration = "(H (1 [75] 4))"
      End
      Begin PaneConfiguration = 10
         NumPanes = 2
         Configuration = "(H (1[66] 2) )"
      End
      Begin PaneConfiguration = 11
         NumPanes = 2
         Configuration = "(H (4 [60] 2))"
      End
      Begin PaneConfiguration = 12
         NumPanes = 1
         Configuration = "(H (1) )"
      End
      Begin PaneConfiguration = 13
         NumPanes = 1
         Configuration = "(V (4))"
      End
      Begin PaneConfiguration = 14
         NumPanes = 1
         Configuration = "(V (2))"
      End
      ActivePaneConfig = 0
   End
   Begin DiagramPane = 
      Begin Origin = 
         Top = 0
         Left = 0
      End
      Begin Tables = 
         Begin Table = "BOQ"
            Begin Extent = 
               Top = 9
               Left = 505
               Bottom = 179
               Right = 669
            End
            DisplayFlags = 280
            TopColumn = 0
         End
         Begin Table = "STOCKMASTER"
            Begin Extent = 
               Top = 10
               Left = 706
               Bottom = 204
               Right = 870
            End
            DisplayFlags = 280
            TopColumn = 8
         End
         Begin Table = "STOCKMASTER_1"
            Begin Extent = 
               Top = 6
               Left = 240
               Bottom = 196
               Right = 404
            End
            DisplayFlags = 280
            TopColumn = 0
         End
      End
   End
   Begin SQLPane = 
   End
   Begin DataPane = 
      Begin ParameterDefaults = ""
      End
      Begin ColumnWidths = 9
         Width = 284
         Width = 1500
         Width = 1950
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
      End
   End
   Begin CriteriaPane = 
      Begin ColumnWidths = 11
         Column = 1950
         Alias = 900
         Table = 1170
         Output = 720
         Append = 1400
         NewValue = 1170
         SortType = 1350
         SortOrder = 1410
         GroupBy = 1350
         Filter = 1350
         Or = 1350
         Or = 1350
         Or = 1350
      End
   End
End
' , @level0type=N'SCHEMA',@level0name=N'dbo', @level1type=N'VIEW',@level1name=N'vwBOQ'
GO
EXEC sys.sp_addextendedproperty @name=N'MS_DiagramPaneCount', @value=1 , @level0type=N'SCHEMA',@level0name=N'dbo', @level1type=N'VIEW',@level1name=N'vwBOQ'
GO
EXEC sys.sp_addextendedproperty @name=N'MS_DiagramPane1', @value=N'[0E232FF0-B466-11cf-A24F-00AA00A3EFFF, 1.00]
Begin DesignProperties = 
   Begin PaneConfigurations = 
      Begin PaneConfiguration = 0
         NumPanes = 4
         Configuration = "(H (1[40] 4[20] 2[20] 3) )"
      End
      Begin PaneConfiguration = 1
         NumPanes = 3
         Configuration = "(H (1 [50] 4 [25] 3))"
      End
      Begin PaneConfiguration = 2
         NumPanes = 3
         Configuration = "(H (1 [50] 2 [25] 3))"
      End
      Begin PaneConfiguration = 3
         NumPanes = 3
         Configuration = "(H (4 [30] 2 [40] 3))"
      End
      Begin PaneConfiguration = 4
         NumPanes = 2
         Configuration = "(H (1 [56] 3))"
      End
      Begin PaneConfiguration = 5
         NumPanes = 2
         Configuration = "(H (2 [66] 3))"
      End
      Begin PaneConfiguration = 6
         NumPanes = 2
         Configuration = "(H (4 [50] 3))"
      End
      Begin PaneConfiguration = 7
         NumPanes = 1
         Configuration = "(V (3))"
      End
      Begin PaneConfiguration = 8
         NumPanes = 3
         Configuration = "(H (1[56] 4[18] 2) )"
      End
      Begin PaneConfiguration = 9
         NumPanes = 2
         Configuration = "(H (1 [75] 4))"
      End
      Begin PaneConfiguration = 10
         NumPanes = 2
         Configuration = "(H (1[66] 2) )"
      End
      Begin PaneConfiguration = 11
         NumPanes = 2
         Configuration = "(H (4 [60] 2))"
      End
      Begin PaneConfiguration = 12
         NumPanes = 1
         Configuration = "(H (1) )"
      End
      Begin PaneConfiguration = 13
         NumPanes = 1
         Configuration = "(V (4))"
      End
      Begin PaneConfiguration = 14
         NumPanes = 1
         Configuration = "(V (2))"
      End
      ActivePaneConfig = 0
   End
   Begin DiagramPane = 
      Begin Origin = 
         Top = 0
         Left = 0
      End
      Begin Tables = 
         Begin Table = "STOCKMASTER"
            Begin Extent = 
               Top = 6
               Left = 38
               Bottom = 125
               Right = 202
            End
            DisplayFlags = 280
            TopColumn = 72
         End
         Begin Table = "POCusTra"
            Begin Extent = 
               Top = 6
               Left = 240
               Bottom = 125
               Right = 400
            End
            DisplayFlags = 280
            TopColumn = 9
         End
         Begin Table = "customer"
            Begin Extent = 
               Top = 126
               Left = 38
               Bottom = 245
               Right = 199
            End
            DisplayFlags = 280
            TopColumn = 0
         End
         Begin Table = "POCus"
            Begin Extent = 
               Top = 126
               Left = 237
               Bottom = 245
               Right = 397
            End
            DisplayFlags = 280
            TopColumn = 0
         End
      End
   End
   Begin SQLPane = 
   End
   Begin DataPane = 
      Begin ParameterDefaults = ""
      End
      Begin ColumnWidths = 29
         Width = 284
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 15' , @level0type=N'SCHEMA',@level0name=N'dbo', @level1type=N'VIEW',@level1name=N'vwCusPO'
GO
EXEC sys.sp_addextendedproperty @name=N'MS_DiagramPane2', @value=N'00
         Width = 1500
         Width = 1500
         Width = 1500
      End
   End
   Begin CriteriaPane = 
      Begin ColumnWidths = 11
         Column = 1440
         Alias = 900
         Table = 1170
         Output = 720
         Append = 1400
         NewValue = 1170
         SortType = 1350
         SortOrder = 1410
         GroupBy = 1350
         Filter = 1350
         Or = 1350
         Or = 1350
         Or = 1350
      End
   End
End
' , @level0type=N'SCHEMA',@level0name=N'dbo', @level1type=N'VIEW',@level1name=N'vwCusPO'
GO
EXEC sys.sp_addextendedproperty @name=N'MS_DiagramPaneCount', @value=2 , @level0type=N'SCHEMA',@level0name=N'dbo', @level1type=N'VIEW',@level1name=N'vwCusPO'
GO
EXEC sys.sp_addextendedproperty @name=N'MS_DiagramPane1', @value=N'[0E232FF0-B466-11cf-A24F-00AA00A3EFFF, 1.00]
Begin DesignProperties = 
   Begin PaneConfigurations = 
      Begin PaneConfiguration = 0
         NumPanes = 4
         Configuration = "(H (1[40] 4[20] 2[20] 3) )"
      End
      Begin PaneConfiguration = 1
         NumPanes = 3
         Configuration = "(H (1 [50] 4 [25] 3))"
      End
      Begin PaneConfiguration = 2
         NumPanes = 3
         Configuration = "(H (1 [50] 2 [25] 3))"
      End
      Begin PaneConfiguration = 3
         NumPanes = 3
         Configuration = "(H (4 [30] 2 [40] 3))"
      End
      Begin PaneConfiguration = 4
         NumPanes = 2
         Configuration = "(H (1 [56] 3))"
      End
      Begin PaneConfiguration = 5
         NumPanes = 2
         Configuration = "(H (2 [66] 3))"
      End
      Begin PaneConfiguration = 6
         NumPanes = 2
         Configuration = "(H (4 [50] 3))"
      End
      Begin PaneConfiguration = 7
         NumPanes = 1
         Configuration = "(V (3))"
      End
      Begin PaneConfiguration = 8
         NumPanes = 3
         Configuration = "(H (1[56] 4[18] 2) )"
      End
      Begin PaneConfiguration = 9
         NumPanes = 2
         Configuration = "(H (1 [75] 4))"
      End
      Begin PaneConfiguration = 10
         NumPanes = 2
         Configuration = "(H (1[66] 2) )"
      End
      Begin PaneConfiguration = 11
         NumPanes = 2
         Configuration = "(H (4 [60] 2))"
      End
      Begin PaneConfiguration = 12
         NumPanes = 1
         Configuration = "(H (1) )"
      End
      Begin PaneConfiguration = 13
         NumPanes = 1
         Configuration = "(V (4))"
      End
      Begin PaneConfiguration = 14
         NumPanes = 1
         Configuration = "(V (2))"
      End
      ActivePaneConfig = 0
   End
   Begin DiagramPane = 
      Begin Origin = 
         Top = 0
         Left = 0
      End
      Begin Tables = 
         Begin Table = "customer"
            Begin Extent = 
               Top = 6
               Left = 38
               Bottom = 216
               Right = 199
            End
            DisplayFlags = 280
            TopColumn = 11
         End
      End
   End
   Begin SQLPane = 
   End
   Begin DataPane = 
      Begin ParameterDefaults = ""
      End
      Begin ColumnWidths = 22
         Width = 284
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
      End
   End
   Begin CriteriaPane = 
      Begin ColumnWidths = 11
         Column = 1440
         Alias = 900
         Table = 1170
         Output = 720
         Append = 1400
         NewValue = 1170
         SortType = 1350
         SortOrder = 1410
         GroupBy = 1350
         Filter = 1350
         Or = 1350
         Or = 1350
         Or = 1350
      End
   End
End
' , @level0type=N'SCHEMA',@level0name=N'dbo', @level1type=N'VIEW',@level1name=N'vwCustomer'
GO
EXEC sys.sp_addextendedproperty @name=N'MS_DiagramPaneCount', @value=1 , @level0type=N'SCHEMA',@level0name=N'dbo', @level1type=N'VIEW',@level1name=N'vwCustomer'
GO
EXEC sys.sp_addextendedproperty @name=N'MS_DiagramPane1', @value=N'[0E232FF0-B466-11cf-A24F-00AA00A3EFFF, 1.00]
Begin DesignProperties = 
   Begin PaneConfigurations = 
      Begin PaneConfiguration = 0
         NumPanes = 4
         Configuration = "(H (1[40] 4[20] 2[20] 3) )"
      End
      Begin PaneConfiguration = 1
         NumPanes = 3
         Configuration = "(H (1 [50] 4 [25] 3))"
      End
      Begin PaneConfiguration = 2
         NumPanes = 3
         Configuration = "(H (1 [50] 2 [25] 3))"
      End
      Begin PaneConfiguration = 3
         NumPanes = 3
         Configuration = "(H (4 [30] 2 [40] 3))"
      End
      Begin PaneConfiguration = 4
         NumPanes = 2
         Configuration = "(H (1 [56] 3))"
      End
      Begin PaneConfiguration = 5
         NumPanes = 2
         Configuration = "(H (2 [66] 3))"
      End
      Begin PaneConfiguration = 6
         NumPanes = 2
         Configuration = "(H (4 [50] 3))"
      End
      Begin PaneConfiguration = 7
         NumPanes = 1
         Configuration = "(V (3))"
      End
      Begin PaneConfiguration = 8
         NumPanes = 3
         Configuration = "(H (1[56] 4[18] 2) )"
      End
      Begin PaneConfiguration = 9
         NumPanes = 2
         Configuration = "(H (1 [75] 4))"
      End
      Begin PaneConfiguration = 10
         NumPanes = 2
         Configuration = "(H (1[66] 2) )"
      End
      Begin PaneConfiguration = 11
         NumPanes = 2
         Configuration = "(H (4 [60] 2))"
      End
      Begin PaneConfiguration = 12
         NumPanes = 1
         Configuration = "(H (1) )"
      End
      Begin PaneConfiguration = 13
         NumPanes = 1
         Configuration = "(V (4))"
      End
      Begin PaneConfiguration = 14
         NumPanes = 1
         Configuration = "(V (2))"
      End
      ActivePaneConfig = 0
   End
   Begin DiagramPane = 
      Begin Origin = 
         Top = 0
         Left = 0
      End
      Begin Tables = 
         Begin Table = "RS1"
            Begin Extent = 
               Top = 6
               Left = 38
               Bottom = 125
               Right = 198
            End
            DisplayFlags = 280
            TopColumn = 0
         End
         Begin Table = "STOCKMASTER"
            Begin Extent = 
               Top = 6
               Left = 236
               Bottom = 125
               Right = 428
            End
            DisplayFlags = 280
            TopColumn = 0
         End
      End
   End
   Begin SQLPane = 
   End
   Begin DataPane = 
      Begin ParameterDefaults = ""
      End
      Begin ColumnWidths = 9
         Width = 284
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
      End
   End
   Begin CriteriaPane = 
      Begin ColumnWidths = 11
         Column = 1440
         Alias = 900
         Table = 1170
         Output = 720
         Append = 1400
         NewValue = 1170
         SortType = 1350
         SortOrder = 1410
         GroupBy = 1350
         Filter = 1350
         Or = 1350
         Or = 1350
         Or = 1350
      End
   End
End
' , @level0type=N'SCHEMA',@level0name=N'dbo', @level1type=N'VIEW',@level1name=N'VwDataforPo'
GO
EXEC sys.sp_addextendedproperty @name=N'MS_DiagramPaneCount', @value=1 , @level0type=N'SCHEMA',@level0name=N'dbo', @level1type=N'VIEW',@level1name=N'VwDataforPo'
GO
EXEC sys.sp_addextendedproperty @name=N'MS_DiagramPane1', @value=N'[0E232FF0-B466-11cf-A24F-00AA00A3EFFF, 1.00]
Begin DesignProperties = 
   Begin PaneConfigurations = 
      Begin PaneConfiguration = 0
         NumPanes = 4
         Configuration = "(H (1[35] 4[8] 2[26] 3) )"
      End
      Begin PaneConfiguration = 1
         NumPanes = 3
         Configuration = "(H (1 [50] 4 [25] 3))"
      End
      Begin PaneConfiguration = 2
         NumPanes = 3
         Configuration = "(H (1 [50] 2 [25] 3))"
      End
      Begin PaneConfiguration = 3
         NumPanes = 3
         Configuration = "(H (4 [30] 2 [40] 3))"
      End
      Begin PaneConfiguration = 4
         NumPanes = 2
         Configuration = "(H (1 [56] 3))"
      End
      Begin PaneConfiguration = 5
         NumPanes = 2
         Configuration = "(H (2 [66] 3))"
      End
      Begin PaneConfiguration = 6
         NumPanes = 2
         Configuration = "(H (4 [50] 3))"
      End
      Begin PaneConfiguration = 7
         NumPanes = 1
         Configuration = "(V (3))"
      End
      Begin PaneConfiguration = 8
         NumPanes = 3
         Configuration = "(H (1[56] 4[18] 2) )"
      End
      Begin PaneConfiguration = 9
         NumPanes = 2
         Configuration = "(H (1 [75] 4))"
      End
      Begin PaneConfiguration = 10
         NumPanes = 2
         Configuration = "(H (1[66] 2) )"
      End
      Begin PaneConfiguration = 11
         NumPanes = 2
         Configuration = "(H (4 [60] 2))"
      End
      Begin PaneConfiguration = 12
         NumPanes = 1
         Configuration = "(H (1) )"
      End
      Begin PaneConfiguration = 13
         NumPanes = 1
         Configuration = "(V (4))"
      End
      Begin PaneConfiguration = 14
         NumPanes = 1
         Configuration = "(V (2))"
      End
      ActivePaneConfig = 0
   End
   Begin DiagramPane = 
      Begin Origin = 
         Top = -108
         Left = 0
      End
      Begin Tables = 
         Begin Table = "invoice"
            Begin Extent = 
               Top = 6
               Left = 636
               Bottom = 125
               Right = 796
            End
            DisplayFlags = 280
            TopColumn = 0
         End
         Begin Table = "invtra"
            Begin Extent = 
               Top = 6
               Left = 438
               Bottom = 125
               Right = 598
            End
            DisplayFlags = 280
            TopColumn = 0
         End
         Begin Table = "ItemSupplier"
            Begin Extent = 
               Top = 6
               Left = 38
               Bottom = 95
               Right = 198
            End
            DisplayFlags = 280
            TopColumn = 0
         End
         Begin Table = "STOCKMASTER"
            Begin Extent = 
               Top = 6
               Left = 236
               Bottom = 216
               Right = 400
            End
            DisplayFlags = 280
            TopColumn = 53
         End
      End
   End
   Begin SQLPane = 
   End
   Begin DataPane = 
      Begin ParameterDefaults = ""
      End
      Begin ColumnWidths = 14
         Width = 284
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
      End
   End
   Begin CriteriaPane = 
      Begin ColumnWidths = 11
         Column = 1440
         Alias = 900
         Table = 1170
         Output = 720
         Append = 1400
         NewValue = 1170
         SortType = 1350
         SortOrder = 1410
' , @level0type=N'SCHEMA',@level0name=N'dbo', @level1type=N'VIEW',@level1name=N'vwDataForPo1'
GO
EXEC sys.sp_addextendedproperty @name=N'MS_DiagramPane2', @value=N'
         GroupBy = 1350
         Filter = 1350
         Or = 1350
         Or = 1350
         Or = 1350
      End
   End
End
' , @level0type=N'SCHEMA',@level0name=N'dbo', @level1type=N'VIEW',@level1name=N'vwDataForPo1'
GO
EXEC sys.sp_addextendedproperty @name=N'MS_DiagramPaneCount', @value=2 , @level0type=N'SCHEMA',@level0name=N'dbo', @level1type=N'VIEW',@level1name=N'vwDataForPo1'
GO
EXEC sys.sp_addextendedproperty @name=N'MS_DiagramPane1', @value=N'[0E232FF0-B466-11cf-A24F-00AA00A3EFFF, 1.00]
Begin DesignProperties = 
   Begin PaneConfigurations = 
      Begin PaneConfiguration = 0
         NumPanes = 4
         Configuration = "(H (1[41] 4[12] 2[20] 3) )"
      End
      Begin PaneConfiguration = 1
         NumPanes = 3
         Configuration = "(H (1 [50] 4 [25] 3))"
      End
      Begin PaneConfiguration = 2
         NumPanes = 3
         Configuration = "(H (1 [50] 2 [25] 3))"
      End
      Begin PaneConfiguration = 3
         NumPanes = 3
         Configuration = "(H (4 [30] 2 [40] 3))"
      End
      Begin PaneConfiguration = 4
         NumPanes = 2
         Configuration = "(H (1 [56] 3))"
      End
      Begin PaneConfiguration = 5
         NumPanes = 2
         Configuration = "(H (2 [66] 3))"
      End
      Begin PaneConfiguration = 6
         NumPanes = 2
         Configuration = "(H (4 [50] 3))"
      End
      Begin PaneConfiguration = 7
         NumPanes = 1
         Configuration = "(V (3))"
      End
      Begin PaneConfiguration = 8
         NumPanes = 3
         Configuration = "(H (1[56] 4[18] 2) )"
      End
      Begin PaneConfiguration = 9
         NumPanes = 2
         Configuration = "(H (1 [75] 4))"
      End
      Begin PaneConfiguration = 10
         NumPanes = 2
         Configuration = "(H (1[66] 2) )"
      End
      Begin PaneConfiguration = 11
         NumPanes = 2
         Configuration = "(H (4 [60] 2))"
      End
      Begin PaneConfiguration = 12
         NumPanes = 1
         Configuration = "(H (1) )"
      End
      Begin PaneConfiguration = 13
         NumPanes = 1
         Configuration = "(V (4))"
      End
      Begin PaneConfiguration = 14
         NumPanes = 1
         Configuration = "(V (2))"
      End
      ActivePaneConfig = 0
   End
   Begin DiagramPane = 
      Begin Origin = 
         Top = 0
         Left = 0
      End
      Begin Tables = 
         Begin Table = "EmplJobAlloca"
            Begin Extent = 
               Top = 6
               Left = 38
               Bottom = 216
               Right = 198
            End
            DisplayFlags = 280
            TopColumn = 0
         End
         Begin Table = "workers"
            Begin Extent = 
               Top = 6
               Left = 236
               Bottom = 155
               Right = 396
            End
            DisplayFlags = 280
            TopColumn = 0
         End
      End
   End
   Begin SQLPane = 
   End
   Begin DataPane = 
      Begin ParameterDefaults = ""
      End
      Begin ColumnWidths = 22
         Width = 284
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
      End
   End
   Begin CriteriaPane = 
      Begin ColumnWidths = 11
         Column = 1440
         Alias = 900
         Table = 1170
         Output = 720
         Append = 1400
         NewValue = 1170
         SortType = 1350
         SortOrder = 1410
         GroupBy = 1350
         Filter = 1350
         Or = 1350
         Or = 1350
         Or = 1350
      End
   End
End
' , @level0type=N'SCHEMA',@level0name=N'dbo', @level1type=N'VIEW',@level1name=N'vwEmplJobAllocation'
GO
EXEC sys.sp_addextendedproperty @name=N'MS_DiagramPaneCount', @value=1 , @level0type=N'SCHEMA',@level0name=N'dbo', @level1type=N'VIEW',@level1name=N'vwEmplJobAllocation'
GO
EXEC sys.sp_addextendedproperty @name=N'MS_DiagramPane1', @value=N'[0E232FF0-B466-11cf-A24F-00AA00A3EFFF, 1.00]
Begin DesignProperties = 
   Begin PaneConfigurations = 
      Begin PaneConfiguration = 0
         NumPanes = 4
         Configuration = "(H (1[40] 4[20] 2[20] 3) )"
      End
      Begin PaneConfiguration = 1
         NumPanes = 3
         Configuration = "(H (1 [50] 4 [25] 3))"
      End
      Begin PaneConfiguration = 2
         NumPanes = 3
         Configuration = "(H (1 [50] 2 [25] 3))"
      End
      Begin PaneConfiguration = 3
         NumPanes = 3
         Configuration = "(H (4 [30] 2 [40] 3))"
      End
      Begin PaneConfiguration = 4
         NumPanes = 2
         Configuration = "(H (1 [56] 3))"
      End
      Begin PaneConfiguration = 5
         NumPanes = 2
         Configuration = "(H (2 [66] 3))"
      End
      Begin PaneConfiguration = 6
         NumPanes = 2
         Configuration = "(H (4 [50] 3))"
      End
      Begin PaneConfiguration = 7
         NumPanes = 1
         Configuration = "(V (3))"
      End
      Begin PaneConfiguration = 8
         NumPanes = 3
         Configuration = "(H (1[56] 4[18] 2) )"
      End
      Begin PaneConfiguration = 9
         NumPanes = 2
         Configuration = "(H (1 [75] 4))"
      End
      Begin PaneConfiguration = 10
         NumPanes = 2
         Configuration = "(H (1[66] 2) )"
      End
      Begin PaneConfiguration = 11
         NumPanes = 2
         Configuration = "(H (4 [60] 2))"
      End
      Begin PaneConfiguration = 12
         NumPanes = 1
         Configuration = "(H (1) )"
      End
      Begin PaneConfiguration = 13
         NumPanes = 1
         Configuration = "(V (4))"
      End
      Begin PaneConfiguration = 14
         NumPanes = 1
         Configuration = "(V (2))"
      End
      ActivePaneConfig = 0
   End
   Begin DiagramPane = 
      Begin Origin = 
         Top = 0
         Left = 0
      End
      Begin Tables = 
         Begin Table = "STOCKMASTER"
            Begin Extent = 
               Top = 6
               Left = 434
               Bottom = 265
               Right = 626
            End
            DisplayFlags = 280
            TopColumn = 0
         End
         Begin Table = "gtnSerialTrans"
            Begin Extent = 
               Top = 121
               Left = 236
               Bottom = 280
               Right = 396
            End
            DisplayFlags = 280
            TopColumn = 0
         End
         Begin Table = "gtnSerial"
            Begin Extent = 
               Top = 6
               Left = 38
               Bottom = 208
               Right = 198
            End
            DisplayFlags = 280
            TopColumn = 0
         End
      End
   End
   Begin SQLPane = 
   End
   Begin DataPane = 
      Begin ParameterDefaults = ""
      End
      Begin ColumnWidths = 9
         Width = 284
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
      End
   End
   Begin CriteriaPane = 
      Begin ColumnWidths = 11
         Column = 1440
         Alias = 900
         Table = 1170
         Output = 720
         Append = 1400
         NewValue = 1170
         SortType = 1350
         SortOrder = 1410
         GroupBy = 1350
         Filter = 1350
         Or = 1350
         Or = 1350
         Or = 1350
      End
   End
End
' , @level0type=N'SCHEMA',@level0name=N'dbo', @level1type=N'VIEW',@level1name=N'vwGTNSerial'
GO
EXEC sys.sp_addextendedproperty @name=N'MS_DiagramPaneCount', @value=1 , @level0type=N'SCHEMA',@level0name=N'dbo', @level1type=N'VIEW',@level1name=N'vwGTNSerial'
GO
EXEC sys.sp_addextendedproperty @name=N'MS_DiagramPane1', @value=N'[0E232FF0-B466-11cf-A24F-00AA00A3EFFF, 1.00]
Begin DesignProperties = 
   Begin PaneConfigurations = 
      Begin PaneConfiguration = 0
         NumPanes = 4
         Configuration = "(H (1[40] 4[20] 2[20] 3) )"
      End
      Begin PaneConfiguration = 1
         NumPanes = 3
         Configuration = "(H (1 [50] 4 [25] 3))"
      End
      Begin PaneConfiguration = 2
         NumPanes = 3
         Configuration = "(H (1 [50] 2 [25] 3))"
      End
      Begin PaneConfiguration = 3
         NumPanes = 3
         Configuration = "(H (4 [30] 2 [40] 3))"
      End
      Begin PaneConfiguration = 4
         NumPanes = 2
         Configuration = "(H (1 [56] 3))"
      End
      Begin PaneConfiguration = 5
         NumPanes = 2
         Configuration = "(H (2 [66] 3))"
      End
      Begin PaneConfiguration = 6
         NumPanes = 2
         Configuration = "(H (4 [50] 3))"
      End
      Begin PaneConfiguration = 7
         NumPanes = 1
         Configuration = "(V (3))"
      End
      Begin PaneConfiguration = 8
         NumPanes = 3
         Configuration = "(H (1[56] 4[18] 2) )"
      End
      Begin PaneConfiguration = 9
         NumPanes = 2
         Configuration = "(H (1 [75] 4))"
      End
      Begin PaneConfiguration = 10
         NumPanes = 2
         Configuration = "(H (1[66] 2) )"
      End
      Begin PaneConfiguration = 11
         NumPanes = 2
         Configuration = "(H (4 [60] 2))"
      End
      Begin PaneConfiguration = 12
         NumPanes = 1
         Configuration = "(H (1) )"
      End
      Begin PaneConfiguration = 13
         NumPanes = 1
         Configuration = "(V (4))"
      End
      Begin PaneConfiguration = 14
         NumPanes = 1
         Configuration = "(V (2))"
      End
      ActivePaneConfig = 0
   End
   Begin DiagramPane = 
      Begin Origin = 
         Top = 0
         Left = 0
      End
      Begin Tables = 
         Begin Table = "InvReturn"
            Begin Extent = 
               Top = 6
               Left = 38
               Bottom = 216
               Right = 198
            End
            DisplayFlags = 280
            TopColumn = 7
         End
         Begin Table = "suplier"
            Begin Extent = 
               Top = 91
               Left = 245
               Bottom = 232
               Right = 405
            End
            DisplayFlags = 280
            TopColumn = 1
         End
         Begin Table = "STOCKMASTER_1"
            Begin Extent = 
               Top = 6
               Left = 236
               Bottom = 125
               Right = 428
            End
            DisplayFlags = 280
            TopColumn = 0
         End
         Begin Table = "customer"
            Begin Extent = 
               Top = 6
               Left = 438
               Bottom = 174
               Right = 599
            End
            DisplayFlags = 280
            TopColumn = 0
         End
         Begin Table = "STOCKMASTER_2"
            Begin Extent = 
               Top = 7
               Left = 653
               Bottom = 126
               Right = 845
            End
            DisplayFlags = 280
            TopColumn = 0
         End
      End
   End
   Begin SQLPane = 
   End
   Begin DataPane = 
      Begin ParameterDefaults = ""
      End
      Begin ColumnWidths = 24
         Width = 284
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
   ' , @level0type=N'SCHEMA',@level0name=N'dbo', @level1type=N'VIEW',@level1name=N'vwInvReturns'
GO
EXEC sys.sp_addextendedproperty @name=N'MS_DiagramPane2', @value=N'      Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
      End
   End
   Begin CriteriaPane = 
      Begin ColumnWidths = 11
         Column = 1440
         Alias = 900
         Table = 1170
         Output = 720
         Append = 1400
         NewValue = 1170
         SortType = 1350
         SortOrder = 1410
         GroupBy = 1350
         Filter = 1350
         Or = 1350
         Or = 1350
         Or = 1350
      End
   End
End
' , @level0type=N'SCHEMA',@level0name=N'dbo', @level1type=N'VIEW',@level1name=N'vwInvReturns'
GO
EXEC sys.sp_addextendedproperty @name=N'MS_DiagramPaneCount', @value=2 , @level0type=N'SCHEMA',@level0name=N'dbo', @level1type=N'VIEW',@level1name=N'vwInvReturns'
GO
EXEC sys.sp_addextendedproperty @name=N'MS_DiagramPane1', @value=N'[0E232FF0-B466-11cf-A24F-00AA00A3EFFF, 1.00]
Begin DesignProperties = 
   Begin PaneConfigurations = 
      Begin PaneConfiguration = 0
         NumPanes = 4
         Configuration = "(H (1[43] 4[11] 2[18] 3) )"
      End
      Begin PaneConfiguration = 1
         NumPanes = 3
         Configuration = "(H (1 [50] 4 [25] 3))"
      End
      Begin PaneConfiguration = 2
         NumPanes = 3
         Configuration = "(H (1 [50] 2 [25] 3))"
      End
      Begin PaneConfiguration = 3
         NumPanes = 3
         Configuration = "(H (4 [30] 2 [40] 3))"
      End
      Begin PaneConfiguration = 4
         NumPanes = 2
         Configuration = "(H (1 [56] 3))"
      End
      Begin PaneConfiguration = 5
         NumPanes = 2
         Configuration = "(H (2 [66] 3))"
      End
      Begin PaneConfiguration = 6
         NumPanes = 2
         Configuration = "(H (4 [50] 3))"
      End
      Begin PaneConfiguration = 7
         NumPanes = 1
         Configuration = "(V (3))"
      End
      Begin PaneConfiguration = 8
         NumPanes = 3
         Configuration = "(H (1[56] 4[18] 2) )"
      End
      Begin PaneConfiguration = 9
         NumPanes = 2
         Configuration = "(H (1 [75] 4))"
      End
      Begin PaneConfiguration = 10
         NumPanes = 2
         Configuration = "(H (1[66] 2) )"
      End
      Begin PaneConfiguration = 11
         NumPanes = 2
         Configuration = "(H (4 [60] 2))"
      End
      Begin PaneConfiguration = 12
         NumPanes = 1
         Configuration = "(H (1) )"
      End
      Begin PaneConfiguration = 13
         NumPanes = 1
         Configuration = "(V (4))"
      End
      Begin PaneConfiguration = 14
         NumPanes = 1
         Configuration = "(V (2))"
      End
      ActivePaneConfig = 0
   End
   Begin DiagramPane = 
      Begin Origin = 
         Top = 0
         Left = 0
      End
      Begin Tables = 
         Begin Table = "InvReturn"
            Begin Extent = 
               Top = 6
               Left = 38
               Bottom = 228
               Right = 198
            End
            DisplayFlags = 280
            TopColumn = 5
         End
         Begin Table = "STOCKMASTER"
            Begin Extent = 
               Top = 6
               Left = 236
               Bottom = 232
               Right = 428
            End
            DisplayFlags = 280
            TopColumn = 0
         End
      End
   End
   Begin SQLPane = 
   End
   Begin DataPane = 
      Begin ParameterDefaults = ""
      End
      Begin ColumnWidths = 14
         Width = 284
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
      End
   End
   Begin CriteriaPane = 
      Begin ColumnWidths = 11
         Column = 1440
         Alias = 900
         Table = 1170
         Output = 720
         Append = 1400
         NewValue = 1170
         SortType = 1350
         SortOrder = 1410
         GroupBy = 1350
         Filter = 1350
         Or = 1350
         Or = 1350
         Or = 1350
      End
   End
End
' , @level0type=N'SCHEMA',@level0name=N'dbo', @level1type=N'VIEW',@level1name=N'vwInvRtnTra'
GO
EXEC sys.sp_addextendedproperty @name=N'MS_DiagramPaneCount', @value=1 , @level0type=N'SCHEMA',@level0name=N'dbo', @level1type=N'VIEW',@level1name=N'vwInvRtnTra'
GO
EXEC sys.sp_addextendedproperty @name=N'MS_DiagramPane1', @value=N'[0E232FF0-B466-11cf-A24F-00AA00A3EFFF, 1.00]
Begin DesignProperties = 
   Begin PaneConfigurations = 
      Begin PaneConfiguration = 0
         NumPanes = 4
         Configuration = "(H (1[40] 4[20] 2[20] 3) )"
      End
      Begin PaneConfiguration = 1
         NumPanes = 3
         Configuration = "(H (1 [50] 4 [25] 3))"
      End
      Begin PaneConfiguration = 2
         NumPanes = 3
         Configuration = "(H (1 [50] 2 [25] 3))"
      End
      Begin PaneConfiguration = 3
         NumPanes = 3
         Configuration = "(H (4 [30] 2 [40] 3))"
      End
      Begin PaneConfiguration = 4
         NumPanes = 2
         Configuration = "(H (1 [56] 3))"
      End
      Begin PaneConfiguration = 5
         NumPanes = 2
         Configuration = "(H (2 [66] 3))"
      End
      Begin PaneConfiguration = 6
         NumPanes = 2
         Configuration = "(H (4 [50] 3))"
      End
      Begin PaneConfiguration = 7
         NumPanes = 1
         Configuration = "(V (3))"
      End
      Begin PaneConfiguration = 8
         NumPanes = 3
         Configuration = "(H (1[56] 4[18] 2) )"
      End
      Begin PaneConfiguration = 9
         NumPanes = 2
         Configuration = "(H (1 [75] 4))"
      End
      Begin PaneConfiguration = 10
         NumPanes = 2
         Configuration = "(H (1[66] 2) )"
      End
      Begin PaneConfiguration = 11
         NumPanes = 2
         Configuration = "(H (4 [60] 2))"
      End
      Begin PaneConfiguration = 12
         NumPanes = 1
         Configuration = "(H (1) )"
      End
      Begin PaneConfiguration = 13
         NumPanes = 1
         Configuration = "(V (4))"
      End
      Begin PaneConfiguration = 14
         NumPanes = 1
         Configuration = "(V (2))"
      End
      ActivePaneConfig = 0
   End
   Begin DiagramPane = 
      Begin Origin = 
         Top = 0
         Left = 0
      End
      Begin Tables = 
         Begin Table = "invtra"
            Begin Extent = 
               Top = 6
               Left = 38
               Bottom = 199
               Right = 198
            End
            DisplayFlags = 280
            TopColumn = 7
         End
      End
   End
   Begin SQLPane = 
   End
   Begin DataPane = 
      Begin ParameterDefaults = ""
      End
      Begin ColumnWidths = 9
         Width = 284
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
      End
   End
   Begin CriteriaPane = 
      Begin ColumnWidths = 12
         Column = 1440
         Alias = 900
         Table = 1170
         Output = 720
         Append = 1400
         NewValue = 1170
         SortType = 1350
         SortOrder = 1410
         GroupBy = 1350
         Filter = 1350
         Or = 1350
         Or = 1350
         Or = 1350
      End
   End
End
' , @level0type=N'SCHEMA',@level0name=N'dbo', @level1type=N'VIEW',@level1name=N'vwInvSummaryTra'
GO
EXEC sys.sp_addextendedproperty @name=N'MS_DiagramPaneCount', @value=1 , @level0type=N'SCHEMA',@level0name=N'dbo', @level1type=N'VIEW',@level1name=N'vwInvSummaryTra'
GO
EXEC sys.sp_addextendedproperty @name=N'MS_DiagramPane1', @value=N'[0E232FF0-B466-11cf-A24F-00AA00A3EFFF, 1.00]
Begin DesignProperties = 
   Begin PaneConfigurations = 
      Begin PaneConfiguration = 0
         NumPanes = 4
         Configuration = "(H (1[40] 4[20] 2[20] 3) )"
      End
      Begin PaneConfiguration = 1
         NumPanes = 3
         Configuration = "(H (1 [50] 4 [25] 3))"
      End
      Begin PaneConfiguration = 2
         NumPanes = 3
         Configuration = "(H (1 [50] 2 [25] 3))"
      End
      Begin PaneConfiguration = 3
         NumPanes = 3
         Configuration = "(H (4 [30] 2 [40] 3))"
      End
      Begin PaneConfiguration = 4
         NumPanes = 2
         Configuration = "(H (1 [56] 3))"
      End
      Begin PaneConfiguration = 5
         NumPanes = 2
         Configuration = "(H (2 [66] 3))"
      End
      Begin PaneConfiguration = 6
         NumPanes = 2
         Configuration = "(H (4 [50] 3))"
      End
      Begin PaneConfiguration = 7
         NumPanes = 1
         Configuration = "(V (3))"
      End
      Begin PaneConfiguration = 8
         NumPanes = 3
         Configuration = "(H (1[56] 4[18] 2) )"
      End
      Begin PaneConfiguration = 9
         NumPanes = 2
         Configuration = "(H (1 [75] 4))"
      End
      Begin PaneConfiguration = 10
         NumPanes = 2
         Configuration = "(H (1[66] 2) )"
      End
      Begin PaneConfiguration = 11
         NumPanes = 2
         Configuration = "(H (4 [60] 2))"
      End
      Begin PaneConfiguration = 12
         NumPanes = 1
         Configuration = "(H (1) )"
      End
      Begin PaneConfiguration = 13
         NumPanes = 1
         Configuration = "(V (4))"
      End
      Begin PaneConfiguration = 14
         NumPanes = 1
         Configuration = "(V (2))"
      End
      ActivePaneConfig = 0
   End
   Begin DiagramPane = 
      Begin Origin = 
         Top = 0
         Left = 0
      End
      Begin Tables = 
         Begin Table = "ItemSupplier"
            Begin Extent = 
               Top = 6
               Left = 38
               Bottom = 95
               Right = 198
            End
            DisplayFlags = 280
            TopColumn = 0
         End
         Begin Table = "suplier"
            Begin Extent = 
               Top = 3
               Left = 361
               Bottom = 122
               Right = 521
            End
            DisplayFlags = 280
            TopColumn = 0
         End
         Begin Table = "STOCKMASTER"
            Begin Extent = 
               Top = 137
               Left = 284
               Bottom = 256
               Right = 476
            End
            DisplayFlags = 280
            TopColumn = 0
         End
      End
   End
   Begin SQLPane = 
   End
   Begin DataPane = 
      Begin ParameterDefaults = ""
      End
      Begin ColumnWidths = 9
         Width = 284
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
      End
   End
   Begin CriteriaPane = 
      Begin ColumnWidths = 11
         Column = 1440
         Alias = 1860
         Table = 1170
         Output = 720
         Append = 1400
         NewValue = 1170
         SortType = 1350
         SortOrder = 1410
         GroupBy = 1350
         Filter = 1350
         Or = 1350
         Or = 1350
         Or = 1350
      End
   End
End
' , @level0type=N'SCHEMA',@level0name=N'dbo', @level1type=N'VIEW',@level1name=N'vwItemSupplier'
GO
EXEC sys.sp_addextendedproperty @name=N'MS_DiagramPaneCount', @value=1 , @level0type=N'SCHEMA',@level0name=N'dbo', @level1type=N'VIEW',@level1name=N'vwItemSupplier'
GO
EXEC sys.sp_addextendedproperty @name=N'MS_DiagramPane1', @value=N'[0E232FF0-B466-11cf-A24F-00AA00A3EFFF, 1.00]
Begin DesignProperties = 
   Begin PaneConfigurations = 
      Begin PaneConfiguration = 0
         NumPanes = 4
         Configuration = "(H (1[40] 4[20] 2[20] 3) )"
      End
      Begin PaneConfiguration = 1
         NumPanes = 3
         Configuration = "(H (1 [50] 4 [25] 3))"
      End
      Begin PaneConfiguration = 2
         NumPanes = 3
         Configuration = "(H (1 [50] 2 [25] 3))"
      End
      Begin PaneConfiguration = 3
         NumPanes = 3
         Configuration = "(H (4 [30] 2 [40] 3))"
      End
      Begin PaneConfiguration = 4
         NumPanes = 2
         Configuration = "(H (1 [56] 3))"
      End
      Begin PaneConfiguration = 5
         NumPanes = 2
         Configuration = "(H (2 [66] 3))"
      End
      Begin PaneConfiguration = 6
         NumPanes = 2
         Configuration = "(H (4 [50] 3))"
      End
      Begin PaneConfiguration = 7
         NumPanes = 1
         Configuration = "(V (3))"
      End
      Begin PaneConfiguration = 8
         NumPanes = 3
         Configuration = "(H (1[56] 4[18] 2) )"
      End
      Begin PaneConfiguration = 9
         NumPanes = 2
         Configuration = "(H (1 [75] 4))"
      End
      Begin PaneConfiguration = 10
         NumPanes = 2
         Configuration = "(H (1[66] 2) )"
      End
      Begin PaneConfiguration = 11
         NumPanes = 2
         Configuration = "(H (4 [60] 2))"
      End
      Begin PaneConfiguration = 12
         NumPanes = 1
         Configuration = "(H (1) )"
      End
      Begin PaneConfiguration = 13
         NumPanes = 1
         Configuration = "(V (4))"
      End
      Begin PaneConfiguration = 14
         NumPanes = 1
         Configuration = "(V (2))"
      End
      ActivePaneConfig = 0
   End
   Begin DiagramPane = 
      Begin Origin = 
         Top = 0
         Left = 0
      End
      Begin Tables = 
         Begin Table = "STOCKMASTER"
            Begin Extent = 
               Top = 6
               Left = 434
               Bottom = 194
               Right = 598
            End
            DisplayFlags = 280
            TopColumn = 0
         End
         Begin Table = "JobTrans"
            Begin Extent = 
               Top = 6
               Left = 236
               Bottom = 194
               Right = 396
            End
            DisplayFlags = 280
            TopColumn = 0
         End
         Begin Table = "JobHeader"
            Begin Extent = 
               Top = 6
               Left = 38
               Bottom = 204
               Right = 198
            End
            DisplayFlags = 280
            TopColumn = 0
         End
      End
   End
   Begin SQLPane = 
   End
   Begin DataPane = 
      Begin ParameterDefaults = ""
      End
      Begin ColumnWidths = 10
         Width = 284
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
      End
   End
   Begin CriteriaPane = 
      Begin ColumnWidths = 11
         Column = 1440
         Alias = 900
         Table = 1170
         Output = 720
         Append = 1400
         NewValue = 1170
         SortType = 1350
         SortOrder = 1410
         GroupBy = 1350
         Filter = 1350
         Or = 1350
         Or = 1350
         Or = 1350
      End
   End
End
' , @level0type=N'SCHEMA',@level0name=N'dbo', @level1type=N'VIEW',@level1name=N'vwJob'
GO
EXEC sys.sp_addextendedproperty @name=N'MS_DiagramPaneCount', @value=1 , @level0type=N'SCHEMA',@level0name=N'dbo', @level1type=N'VIEW',@level1name=N'vwJob'
GO
EXEC sys.sp_addextendedproperty @name=N'MS_DiagramPane1', @value=N'[0E232FF0-B466-11cf-A24F-00AA00A3EFFF, 1.00]
Begin DesignProperties = 
   Begin PaneConfigurations = 
      Begin PaneConfiguration = 0
         NumPanes = 4
         Configuration = "(H (1[14] 4[30] 2[21] 3) )"
      End
      Begin PaneConfiguration = 1
         NumPanes = 3
         Configuration = "(H (1 [50] 4 [25] 3))"
      End
      Begin PaneConfiguration = 2
         NumPanes = 3
         Configuration = "(H (1 [50] 2 [25] 3))"
      End
      Begin PaneConfiguration = 3
         NumPanes = 3
         Configuration = "(H (4 [30] 2 [40] 3))"
      End
      Begin PaneConfiguration = 4
         NumPanes = 2
         Configuration = "(H (1 [56] 3))"
      End
      Begin PaneConfiguration = 5
         NumPanes = 2
         Configuration = "(H (2 [66] 3))"
      End
      Begin PaneConfiguration = 6
         NumPanes = 2
         Configuration = "(H (4 [50] 3))"
      End
      Begin PaneConfiguration = 7
         NumPanes = 1
         Configuration = "(V (3))"
      End
      Begin PaneConfiguration = 8
         NumPanes = 3
         Configuration = "(H (1[56] 4[18] 2) )"
      End
      Begin PaneConfiguration = 9
         NumPanes = 2
         Configuration = "(H (1 [75] 4))"
      End
      Begin PaneConfiguration = 10
         NumPanes = 2
         Configuration = "(H (1[66] 2) )"
      End
      Begin PaneConfiguration = 11
         NumPanes = 2
         Configuration = "(H (4 [60] 2))"
      End
      Begin PaneConfiguration = 12
         NumPanes = 1
         Configuration = "(H (1) )"
      End
      Begin PaneConfiguration = 13
         NumPanes = 1
         Configuration = "(V (4))"
      End
      Begin PaneConfiguration = 14
         NumPanes = 1
         Configuration = "(V (2))"
      End
      ActivePaneConfig = 0
   End
   Begin DiagramPane = 
      Begin Origin = 
         Top = 0
         Left = 0
      End
      Begin Tables = 
         Begin Table = "workers"
            Begin Extent = 
               Top = 6
               Left = 636
               Bottom = 125
               Right = 796
            End
            DisplayFlags = 280
            TopColumn = 0
         End
         Begin Table = "JobTrans"
            Begin Extent = 
               Top = 6
               Left = 236
               Bottom = 184
               Right = 396
            End
            DisplayFlags = 280
            TopColumn = 0
         End
         Begin Table = "STOCKMASTER"
            Begin Extent = 
               Top = 0
               Left = 442
               Bottom = 210
               Right = 606
            End
            DisplayFlags = 280
            TopColumn = 0
         End
         Begin Table = "JobHeader"
            Begin Extent = 
               Top = 6
               Left = 38
               Bottom = 194
               Right = 198
            End
            DisplayFlags = 280
            TopColumn = 0
         End
      End
   End
   Begin SQLPane = 
   End
   Begin DataPane = 
      Begin ParameterDefaults = ""
      End
      Begin ColumnWidths = 14
         Width = 284
         Width = 1500
         Width = 3825
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 2265
         Width = 1500
      End
   End
   Begin CriteriaPane = 
      Begin ColumnWidths = 11
         Column = 1440
         Alias = 900
         Table = 1170
         Output = 720
         Append = 1400
         NewValue = 1170
         SortType = 1350
         SortOrder = 1410
  ' , @level0type=N'SCHEMA',@level0name=N'dbo', @level1type=N'VIEW',@level1name=N'vwJobAllocation'
GO
EXEC sys.sp_addextendedproperty @name=N'MS_DiagramPane2', @value=N'       GroupBy = 1350
         Filter = 1350
         Or = 1350
         Or = 1350
         Or = 1350
      End
   End
End
' , @level0type=N'SCHEMA',@level0name=N'dbo', @level1type=N'VIEW',@level1name=N'vwJobAllocation'
GO
EXEC sys.sp_addextendedproperty @name=N'MS_DiagramPaneCount', @value=2 , @level0type=N'SCHEMA',@level0name=N'dbo', @level1type=N'VIEW',@level1name=N'vwJobAllocation'
GO
EXEC sys.sp_addextendedproperty @name=N'MS_DiagramPane1', @value=N'[0E232FF0-B466-11cf-A24F-00AA00A3EFFF, 1.00]
Begin DesignProperties = 
   Begin PaneConfigurations = 
      Begin PaneConfiguration = 0
         NumPanes = 4
         Configuration = "(H (1[30] 4[32] 2[20] 3) )"
      End
      Begin PaneConfiguration = 1
         NumPanes = 3
         Configuration = "(H (1 [50] 4 [25] 3))"
      End
      Begin PaneConfiguration = 2
         NumPanes = 3
         Configuration = "(H (1 [50] 2 [25] 3))"
      End
      Begin PaneConfiguration = 3
         NumPanes = 3
         Configuration = "(H (4 [30] 2 [40] 3))"
      End
      Begin PaneConfiguration = 4
         NumPanes = 2
         Configuration = "(H (1 [56] 3))"
      End
      Begin PaneConfiguration = 5
         NumPanes = 2
         Configuration = "(H (2 [66] 3))"
      End
      Begin PaneConfiguration = 6
         NumPanes = 2
         Configuration = "(H (4 [50] 3))"
      End
      Begin PaneConfiguration = 7
         NumPanes = 1
         Configuration = "(V (3))"
      End
      Begin PaneConfiguration = 8
         NumPanes = 3
         Configuration = "(H (1[56] 4[18] 2) )"
      End
      Begin PaneConfiguration = 9
         NumPanes = 2
         Configuration = "(H (1 [75] 4))"
      End
      Begin PaneConfiguration = 10
         NumPanes = 2
         Configuration = "(H (1[66] 2) )"
      End
      Begin PaneConfiguration = 11
         NumPanes = 2
         Configuration = "(H (4 [60] 2))"
      End
      Begin PaneConfiguration = 12
         NumPanes = 1
         Configuration = "(H (1) )"
      End
      Begin PaneConfiguration = 13
         NumPanes = 1
         Configuration = "(V (4))"
      End
      Begin PaneConfiguration = 14
         NumPanes = 1
         Configuration = "(V (2))"
      End
      ActivePaneConfig = 0
   End
   Begin DiagramPane = 
      Begin Origin = 
         Top = 0
         Left = 0
      End
      Begin Tables = 
         Begin Table = "STOCKMASTER"
            Begin Extent = 
               Top = 23
               Left = 517
               Bottom = 214
               Right = 681
            End
            DisplayFlags = 280
            TopColumn = 0
         End
         Begin Table = "JobGroups"
            Begin Extent = 
               Top = 6
               Left = 240
               Bottom = 193
               Right = 400
            End
            DisplayFlags = 280
            TopColumn = 0
         End
      End
   End
   Begin SQLPane = 
   End
   Begin DataPane = 
      Begin ParameterDefaults = ""
      End
      Begin ColumnWidths = 9
         Width = 284
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
      End
   End
   Begin CriteriaPane = 
      Begin ColumnWidths = 11
         Column = 1440
         Alias = 900
         Table = 1170
         Output = 720
         Append = 1400
         NewValue = 1170
         SortType = 1350
         SortOrder = 1410
         GroupBy = 1350
         Filter = 1350
         Or = 1350
         Or = 1350
         Or = 1350
      End
   End
End
' , @level0type=N'SCHEMA',@level0name=N'dbo', @level1type=N'VIEW',@level1name=N'vwJobGroups'
GO
EXEC sys.sp_addextendedproperty @name=N'MS_DiagramPaneCount', @value=1 , @level0type=N'SCHEMA',@level0name=N'dbo', @level1type=N'VIEW',@level1name=N'vwJobGroups'
GO
EXEC sys.sp_addextendedproperty @name=N'MS_DiagramPane1', @value=N'[0E232FF0-B466-11cf-A24F-00AA00A3EFFF, 1.00]
Begin DesignProperties = 
   Begin PaneConfigurations = 
      Begin PaneConfiguration = 0
         NumPanes = 4
         Configuration = "(H (1[41] 4[20] 2[12] 3) )"
      End
      Begin PaneConfiguration = 1
         NumPanes = 3
         Configuration = "(H (1 [50] 4 [25] 3))"
      End
      Begin PaneConfiguration = 2
         NumPanes = 3
         Configuration = "(H (1 [50] 2 [25] 3))"
      End
      Begin PaneConfiguration = 3
         NumPanes = 3
         Configuration = "(H (4 [30] 2 [40] 3))"
      End
      Begin PaneConfiguration = 4
         NumPanes = 2
         Configuration = "(H (1 [56] 3))"
      End
      Begin PaneConfiguration = 5
         NumPanes = 2
         Configuration = "(H (2 [66] 3))"
      End
      Begin PaneConfiguration = 6
         NumPanes = 2
         Configuration = "(H (4 [50] 3))"
      End
      Begin PaneConfiguration = 7
         NumPanes = 1
         Configuration = "(V (3))"
      End
      Begin PaneConfiguration = 8
         NumPanes = 3
         Configuration = "(H (1[56] 4[18] 2) )"
      End
      Begin PaneConfiguration = 9
         NumPanes = 2
         Configuration = "(H (1 [75] 4))"
      End
      Begin PaneConfiguration = 10
         NumPanes = 2
         Configuration = "(H (1[66] 2) )"
      End
      Begin PaneConfiguration = 11
         NumPanes = 2
         Configuration = "(H (4 [60] 2))"
      End
      Begin PaneConfiguration = 12
         NumPanes = 1
         Configuration = "(H (1) )"
      End
      Begin PaneConfiguration = 13
         NumPanes = 1
         Configuration = "(V (4))"
      End
      Begin PaneConfiguration = 14
         NumPanes = 1
         Configuration = "(V (2))"
      End
      ActivePaneConfig = 0
   End
   Begin DiagramPane = 
      Begin Origin = 
         Top = 0
         Left = 0
      End
      Begin Tables = 
         Begin Table = "JobGroups"
            Begin Extent = 
               Top = 6
               Left = 38
               Bottom = 125
               Right = 198
            End
            DisplayFlags = 280
            TopColumn = 0
         End
      End
   End
   Begin SQLPane = 
   End
   Begin DataPane = 
      Begin ParameterDefaults = ""
      End
      Begin ColumnWidths = 9
         Width = 284
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
      End
   End
   Begin CriteriaPane = 
      Begin ColumnWidths = 12
         Column = 1440
         Alias = 900
         Table = 1170
         Output = 720
         Append = 1400
         NewValue = 1170
         SortType = 1350
         SortOrder = 1410
         GroupBy = 1350
         Filter = 1350
         Or = 1350
         Or = 1350
         Or = 1350
      End
   End
End
' , @level0type=N'SCHEMA',@level0name=N'dbo', @level1type=N'VIEW',@level1name=N'vwJobGroupSummary'
GO
EXEC sys.sp_addextendedproperty @name=N'MS_DiagramPaneCount', @value=1 , @level0type=N'SCHEMA',@level0name=N'dbo', @level1type=N'VIEW',@level1name=N'vwJobGroupSummary'
GO
EXEC sys.sp_addextendedproperty @name=N'MS_DiagramPane1', @value=N'[0E232FF0-B466-11cf-A24F-00AA00A3EFFF, 1.00]
Begin DesignProperties = 
   Begin PaneConfigurations = 
      Begin PaneConfiguration = 0
         NumPanes = 4
         Configuration = "(H (1[40] 4[20] 2[20] 3) )"
      End
      Begin PaneConfiguration = 1
         NumPanes = 3
         Configuration = "(H (1 [50] 4 [25] 3))"
      End
      Begin PaneConfiguration = 2
         NumPanes = 3
         Configuration = "(H (1 [50] 2 [25] 3))"
      End
      Begin PaneConfiguration = 3
         NumPanes = 3
         Configuration = "(H (4 [30] 2 [40] 3))"
      End
      Begin PaneConfiguration = 4
         NumPanes = 2
         Configuration = "(H (1 [56] 3))"
      End
      Begin PaneConfiguration = 5
         NumPanes = 2
         Configuration = "(H (2 [66] 3))"
      End
      Begin PaneConfiguration = 6
         NumPanes = 2
         Configuration = "(H (4 [50] 3))"
      End
      Begin PaneConfiguration = 7
         NumPanes = 1
         Configuration = "(V (3))"
      End
      Begin PaneConfiguration = 8
         NumPanes = 3
         Configuration = "(H (1[56] 4[18] 2) )"
      End
      Begin PaneConfiguration = 9
         NumPanes = 2
         Configuration = "(H (1 [75] 4))"
      End
      Begin PaneConfiguration = 10
         NumPanes = 2
         Configuration = "(H (1[66] 2) )"
      End
      Begin PaneConfiguration = 11
         NumPanes = 2
         Configuration = "(H (4 [60] 2))"
      End
      Begin PaneConfiguration = 12
         NumPanes = 1
         Configuration = "(H (1) )"
      End
      Begin PaneConfiguration = 13
         NumPanes = 1
         Configuration = "(V (4))"
      End
      Begin PaneConfiguration = 14
         NumPanes = 1
         Configuration = "(V (2))"
      End
      ActivePaneConfig = 0
   End
   Begin DiagramPane = 
      Begin Origin = 
         Top = 0
         Left = 0
      End
      Begin Tables = 
         Begin Table = "Lable"
            Begin Extent = 
               Top = 6
               Left = 38
               Bottom = 207
               Right = 211
            End
            DisplayFlags = 280
            TopColumn = 0
         End
         Begin Table = "STOCKMASTER"
            Begin Extent = 
               Top = 6
               Left = 249
               Bottom = 216
               Right = 413
            End
            DisplayFlags = 280
            TopColumn = 30
         End
      End
   End
   Begin SQLPane = 
   End
   Begin DataPane = 
      Begin ParameterDefaults = ""
      End
      Begin ColumnWidths = 9
         Width = 284
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
      End
   End
   Begin CriteriaPane = 
      Begin ColumnWidths = 11
         Column = 1440
         Alias = 900
         Table = 1170
         Output = 720
         Append = 1400
         NewValue = 1170
         SortType = 1350
         SortOrder = 1410
         GroupBy = 1350
         Filter = 1350
         Or = 1350
         Or = 1350
         Or = 1350
      End
   End
End
' , @level0type=N'SCHEMA',@level0name=N'dbo', @level1type=N'VIEW',@level1name=N'vwLable'
GO
EXEC sys.sp_addextendedproperty @name=N'MS_DiagramPaneCount', @value=1 , @level0type=N'SCHEMA',@level0name=N'dbo', @level1type=N'VIEW',@level1name=N'vwLable'
GO
EXEC sys.sp_addextendedproperty @name=N'MS_DiagramPane1', @value=N'[0E232FF0-B466-11cf-A24F-00AA00A3EFFF, 1.00]
Begin DesignProperties = 
   Begin PaneConfigurations = 
      Begin PaneConfiguration = 0
         NumPanes = 4
         Configuration = "(H (1[40] 4[20] 2[20] 3) )"
      End
      Begin PaneConfiguration = 1
         NumPanes = 3
         Configuration = "(H (1 [50] 4 [25] 3))"
      End
      Begin PaneConfiguration = 2
         NumPanes = 3
         Configuration = "(H (1 [50] 2 [25] 3))"
      End
      Begin PaneConfiguration = 3
         NumPanes = 3
         Configuration = "(H (4 [30] 2 [40] 3))"
      End
      Begin PaneConfiguration = 4
         NumPanes = 2
         Configuration = "(H (1 [56] 3))"
      End
      Begin PaneConfiguration = 5
         NumPanes = 2
         Configuration = "(H (2 [66] 3))"
      End
      Begin PaneConfiguration = 6
         NumPanes = 2
         Configuration = "(H (4 [50] 3))"
      End
      Begin PaneConfiguration = 7
         NumPanes = 1
         Configuration = "(V (3))"
      End
      Begin PaneConfiguration = 8
         NumPanes = 3
         Configuration = "(H (1[56] 4[18] 2) )"
      End
      Begin PaneConfiguration = 9
         NumPanes = 2
         Configuration = "(H (1 [75] 4))"
      End
      Begin PaneConfiguration = 10
         NumPanes = 2
         Configuration = "(H (1[66] 2) )"
      End
      Begin PaneConfiguration = 11
         NumPanes = 2
         Configuration = "(H (4 [60] 2))"
      End
      Begin PaneConfiguration = 12
         NumPanes = 1
         Configuration = "(H (1) )"
      End
      Begin PaneConfiguration = 13
         NumPanes = 1
         Configuration = "(V (4))"
      End
      Begin PaneConfiguration = 14
         NumPanes = 1
         Configuration = "(V (2))"
      End
      ActivePaneConfig = 0
   End
   Begin DiagramPane = 
      Begin Origin = 
         Top = 0
         Left = 0
      End
      Begin Tables = 
         Begin Table = "cashhandle"
            Begin Extent = 
               Top = 6
               Left = 38
               Bottom = 216
               Right = 198
            End
            DisplayFlags = 280
            TopColumn = 0
         End
         Begin Table = "paymentstype"
            Begin Extent = 
               Top = 16
               Left = 303
               Bottom = 197
               Right = 463
            End
            DisplayFlags = 280
            TopColumn = 0
         End
         Begin Table = "PaymentTypeGroup"
            Begin Extent = 
               Top = 6
               Left = 501
               Bottom = 110
               Right = 661
            End
            DisplayFlags = 280
            TopColumn = 0
         End
      End
   End
   Begin SQLPane = 
   End
   Begin DataPane = 
      Begin ParameterDefaults = ""
      End
      Begin ColumnWidths = 9
         Width = 284
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
      End
   End
   Begin CriteriaPane = 
      Begin ColumnWidths = 11
         Column = 1440
         Alias = 900
         Table = 1170
         Output = 720
         Append = 1400
         NewValue = 1170
         SortType = 1350
         SortOrder = 1410
         GroupBy = 1350
         Filter = 1350
         Or = 1350
         Or = 1350
         Or = 1350
      End
   End
End
' , @level0type=N'SCHEMA',@level0name=N'dbo', @level1type=N'VIEW',@level1name=N'vwPaymentWOGRN'
GO
EXEC sys.sp_addextendedproperty @name=N'MS_DiagramPaneCount', @value=1 , @level0type=N'SCHEMA',@level0name=N'dbo', @level1type=N'VIEW',@level1name=N'vwPaymentWOGRN'
GO
EXEC sys.sp_addextendedproperty @name=N'MS_DiagramPane1', @value=N'[0E232FF0-B466-11cf-A24F-00AA00A3EFFF, 1.00]
Begin DesignProperties = 
   Begin PaneConfigurations = 
      Begin PaneConfiguration = 0
         NumPanes = 4
         Configuration = "(H (1[34] 4[28] 2[9] 3) )"
      End
      Begin PaneConfiguration = 1
         NumPanes = 3
         Configuration = "(H (1 [50] 4 [25] 3))"
      End
      Begin PaneConfiguration = 2
         NumPanes = 3
         Configuration = "(H (1 [50] 2 [25] 3))"
      End
      Begin PaneConfiguration = 3
         NumPanes = 3
         Configuration = "(H (4 [30] 2 [40] 3))"
      End
      Begin PaneConfiguration = 4
         NumPanes = 2
         Configuration = "(H (1 [56] 3))"
      End
      Begin PaneConfiguration = 5
         NumPanes = 2
         Configuration = "(H (2 [66] 3))"
      End
      Begin PaneConfiguration = 6
         NumPanes = 2
         Configuration = "(H (4 [50] 3))"
      End
      Begin PaneConfiguration = 7
         NumPanes = 1
         Configuration = "(V (3))"
      End
      Begin PaneConfiguration = 8
         NumPanes = 3
         Configuration = "(H (1[56] 4[18] 2) )"
      End
      Begin PaneConfiguration = 9
         NumPanes = 2
         Configuration = "(H (1 [75] 4))"
      End
      Begin PaneConfiguration = 10
         NumPanes = 2
         Configuration = "(H (1[66] 2) )"
      End
      Begin PaneConfiguration = 11
         NumPanes = 2
         Configuration = "(H (4 [60] 2))"
      End
      Begin PaneConfiguration = 12
         NumPanes = 1
         Configuration = "(H (1) )"
      End
      Begin PaneConfiguration = 13
         NumPanes = 1
         Configuration = "(V (4))"
      End
      Begin PaneConfiguration = 14
         NumPanes = 1
         Configuration = "(V (2))"
      End
      ActivePaneConfig = 0
   End
   Begin DiagramPane = 
      Begin Origin = 
         Top = 0
         Left = 0
      End
      Begin Tables = 
         Begin Table = "ProdNoteHeader"
            Begin Extent = 
               Top = 15
               Left = 520
               Bottom = 172
               Right = 680
            End
            DisplayFlags = 280
            TopColumn = 0
         End
         Begin Table = "ProdNote"
            Begin Extent = 
               Top = 4
               Left = 288
               Bottom = 165
               Right = 452
            End
            DisplayFlags = 280
            TopColumn = 4
         End
         Begin Table = "STOCKMASTER"
            Begin Extent = 
               Top = 0
               Left = 697
               Bottom = 200
               Right = 861
            End
            DisplayFlags = 280
            TopColumn = 0
         End
         Begin Table = "STOCKMASTER_1"
            Begin Extent = 
               Top = 6
               Left = 38
               Bottom = 180
               Right = 202
            End
            DisplayFlags = 280
            TopColumn = 2
         End
      End
   End
   Begin SQLPane = 
   End
   Begin DataPane = 
      Begin ParameterDefaults = ""
      End
      Begin ColumnWidths = 14
         Width = 284
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
      End
   End
   Begin CriteriaPane = 
      Begin ColumnWidths = 11
         Column = 1440
         Alias = 900
         Table = 1170
         Output = 720
         Append = 1400
         NewValue = 1170
         SortType = 1350
         SortOrder' , @level0type=N'SCHEMA',@level0name=N'dbo', @level1type=N'VIEW',@level1name=N'vwProdNote'
GO
EXEC sys.sp_addextendedproperty @name=N'MS_DiagramPane2', @value=N' = 1410
         GroupBy = 1350
         Filter = 1350
         Or = 1350
         Or = 1350
         Or = 1350
      End
   End
End
' , @level0type=N'SCHEMA',@level0name=N'dbo', @level1type=N'VIEW',@level1name=N'vwProdNote'
GO
EXEC sys.sp_addextendedproperty @name=N'MS_DiagramPaneCount', @value=2 , @level0type=N'SCHEMA',@level0name=N'dbo', @level1type=N'VIEW',@level1name=N'vwProdNote'
GO
EXEC sys.sp_addextendedproperty @name=N'MS_DiagramPane1', @value=N'[0E232FF0-B466-11cf-A24F-00AA00A3EFFF, 1.00]
Begin DesignProperties = 
   Begin PaneConfigurations = 
      Begin PaneConfiguration = 0
         NumPanes = 4
         Configuration = "(H (1[40] 4[22] 2[11] 3) )"
      End
      Begin PaneConfiguration = 1
         NumPanes = 3
         Configuration = "(H (1 [50] 4 [25] 3))"
      End
      Begin PaneConfiguration = 2
         NumPanes = 3
         Configuration = "(H (1 [50] 2 [25] 3))"
      End
      Begin PaneConfiguration = 3
         NumPanes = 3
         Configuration = "(H (4 [30] 2 [40] 3))"
      End
      Begin PaneConfiguration = 4
         NumPanes = 2
         Configuration = "(H (1 [56] 3))"
      End
      Begin PaneConfiguration = 5
         NumPanes = 2
         Configuration = "(H (2 [66] 3))"
      End
      Begin PaneConfiguration = 6
         NumPanes = 2
         Configuration = "(H (4 [50] 3))"
      End
      Begin PaneConfiguration = 7
         NumPanes = 1
         Configuration = "(V (3))"
      End
      Begin PaneConfiguration = 8
         NumPanes = 3
         Configuration = "(H (1[56] 4[18] 2) )"
      End
      Begin PaneConfiguration = 9
         NumPanes = 2
         Configuration = "(H (1 [75] 4))"
      End
      Begin PaneConfiguration = 10
         NumPanes = 2
         Configuration = "(H (1[66] 2) )"
      End
      Begin PaneConfiguration = 11
         NumPanes = 2
         Configuration = "(H (4 [60] 2))"
      End
      Begin PaneConfiguration = 12
         NumPanes = 1
         Configuration = "(H (1) )"
      End
      Begin PaneConfiguration = 13
         NumPanes = 1
         Configuration = "(V (4))"
      End
      Begin PaneConfiguration = 14
         NumPanes = 1
         Configuration = "(V (2))"
      End
      ActivePaneConfig = 0
   End
   Begin DiagramPane = 
      Begin Origin = 
         Top = 0
         Left = 0
      End
      Begin Tables = 
         Begin Table = "StockSerialNo"
            Begin Extent = 
               Top = 6
               Left = 38
               Bottom = 216
               Right = 241
            End
            DisplayFlags = 280
            TopColumn = 2
         End
         Begin Table = "gtnSerial"
            Begin Extent = 
               Top = 5
               Left = 663
               Bottom = 109
               Right = 823
            End
            DisplayFlags = 280
            TopColumn = 0
         End
         Begin Table = "invoice"
            Begin Extent = 
               Top = 127
               Left = 636
               Bottom = 350
               Right = 796
            End
            DisplayFlags = 280
            TopColumn = 0
         End
         Begin Table = "gren"
            Begin Extent = 
               Top = 67
               Left = 872
               Bottom = 199
               Right = 1032
            End
            DisplayFlags = 280
            TopColumn = 0
         End
         Begin Table = "InvReturn"
            Begin Extent = 
               Top = 86
               Left = 370
               Bottom = 230
               Right = 530
            End
            DisplayFlags = 280
            TopColumn = 0
         End
      End
   End
   Begin SQLPane = 
   End
   Begin DataPane = 
      Begin ParameterDefaults = ""
      End
      Begin ColumnWidths = 14
         Width = 284
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
      E' , @level0type=N'SCHEMA',@level0name=N'dbo', @level1type=N'VIEW',@level1name=N'vwSerialDetails'
GO
EXEC sys.sp_addextendedproperty @name=N'MS_DiagramPane2', @value=N'nd
   End
   Begin CriteriaPane = 
      Begin ColumnWidths = 11
         Column = 1440
         Alias = 1695
         Table = 1170
         Output = 720
         Append = 1400
         NewValue = 1170
         SortType = 1350
         SortOrder = 1410
         GroupBy = 1350
         Filter = 1350
         Or = 1350
         Or = 1350
         Or = 1350
      End
   End
End
' , @level0type=N'SCHEMA',@level0name=N'dbo', @level1type=N'VIEW',@level1name=N'vwSerialDetails'
GO
EXEC sys.sp_addextendedproperty @name=N'MS_DiagramPaneCount', @value=2 , @level0type=N'SCHEMA',@level0name=N'dbo', @level1type=N'VIEW',@level1name=N'vwSerialDetails'
GO
EXEC sys.sp_addextendedproperty @name=N'MS_DiagramPane1', @value=N'[0E232FF0-B466-11cf-A24F-00AA00A3EFFF, 1.00]
Begin DesignProperties = 
   Begin PaneConfigurations = 
      Begin PaneConfiguration = 0
         NumPanes = 4
         Configuration = "(H (1[30] 4[33] 2[16] 3) )"
      End
      Begin PaneConfiguration = 1
         NumPanes = 3
         Configuration = "(H (1 [50] 4 [25] 3))"
      End
      Begin PaneConfiguration = 2
         NumPanes = 3
         Configuration = "(H (1 [50] 2 [25] 3))"
      End
      Begin PaneConfiguration = 3
         NumPanes = 3
         Configuration = "(H (4 [30] 2 [40] 3))"
      End
      Begin PaneConfiguration = 4
         NumPanes = 2
         Configuration = "(H (1 [56] 3))"
      End
      Begin PaneConfiguration = 5
         NumPanes = 2
         Configuration = "(H (2 [66] 3))"
      End
      Begin PaneConfiguration = 6
         NumPanes = 2
         Configuration = "(H (4 [50] 3))"
      End
      Begin PaneConfiguration = 7
         NumPanes = 1
         Configuration = "(V (3))"
      End
      Begin PaneConfiguration = 8
         NumPanes = 3
         Configuration = "(H (1[56] 4[18] 2) )"
      End
      Begin PaneConfiguration = 9
         NumPanes = 2
         Configuration = "(H (1 [75] 4))"
      End
      Begin PaneConfiguration = 10
         NumPanes = 2
         Configuration = "(H (1[66] 2) )"
      End
      Begin PaneConfiguration = 11
         NumPanes = 2
         Configuration = "(H (4 [60] 2))"
      End
      Begin PaneConfiguration = 12
         NumPanes = 1
         Configuration = "(H (1) )"
      End
      Begin PaneConfiguration = 13
         NumPanes = 1
         Configuration = "(V (4))"
      End
      Begin PaneConfiguration = 14
         NumPanes = 1
         Configuration = "(V (2))"
      End
      ActivePaneConfig = 0
   End
   Begin DiagramPane = 
      Begin Origin = 
         Top = 0
         Left = 0
      End
      Begin Tables = 
         Begin Table = "ShipmentOrderItems"
            Begin Extent = 
               Top = 6
               Left = 38
               Bottom = 161
               Right = 276
            End
            DisplayFlags = 280
            TopColumn = 0
         End
         Begin Table = "STOCKMASTER"
            Begin Extent = 
               Top = 6
               Left = 434
               Bottom = 199
               Right = 626
            End
            DisplayFlags = 280
            TopColumn = 48
         End
         Begin Table = "ShipmentOrders"
            Begin Extent = 
               Top = 0
               Left = 716
               Bottom = 202
               Right = 876
            End
            DisplayFlags = 280
            TopColumn = 0
         End
      End
   End
   Begin SQLPane = 
   End
   Begin DataPane = 
      Begin ParameterDefaults = ""
      End
      Begin ColumnWidths = 10
         Width = 284
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 2460
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
      End
   End
   Begin CriteriaPane = 
      Begin ColumnWidths = 11
         Column = 1440
         Alias = 900
         Table = 1170
         Output = 720
         Append = 1400
         NewValue = 1170
         SortType = 1350
         SortOrder = 1410
         GroupBy = 1350
         Filter = 1350
         Or = 1350
         Or = 1350
         Or = 1350
      End
   End
End
' , @level0type=N'SCHEMA',@level0name=N'dbo', @level1type=N'VIEW',@level1name=N'vwShipmentOrderItems'
GO
EXEC sys.sp_addextendedproperty @name=N'MS_DiagramPaneCount', @value=1 , @level0type=N'SCHEMA',@level0name=N'dbo', @level1type=N'VIEW',@level1name=N'vwShipmentOrderItems'
GO
EXEC sys.sp_addextendedproperty @name=N'MS_DiagramPane1', @value=N'[0E232FF0-B466-11cf-A24F-00AA00A3EFFF, 1.00]
Begin DesignProperties = 
   Begin PaneConfigurations = 
      Begin PaneConfiguration = 0
         NumPanes = 4
         Configuration = "(H (1[40] 4[20] 2[20] 3) )"
      End
      Begin PaneConfiguration = 1
         NumPanes = 3
         Configuration = "(H (1 [50] 4 [25] 3))"
      End
      Begin PaneConfiguration = 2
         NumPanes = 3
         Configuration = "(H (1 [50] 2 [25] 3))"
      End
      Begin PaneConfiguration = 3
         NumPanes = 3
         Configuration = "(H (4 [30] 2 [40] 3))"
      End
      Begin PaneConfiguration = 4
         NumPanes = 2
         Configuration = "(H (1 [56] 3))"
      End
      Begin PaneConfiguration = 5
         NumPanes = 2
         Configuration = "(H (2 [66] 3))"
      End
      Begin PaneConfiguration = 6
         NumPanes = 2
         Configuration = "(H (4 [50] 3))"
      End
      Begin PaneConfiguration = 7
         NumPanes = 1
         Configuration = "(V (3))"
      End
      Begin PaneConfiguration = 8
         NumPanes = 3
         Configuration = "(H (1[56] 4[18] 2) )"
      End
      Begin PaneConfiguration = 9
         NumPanes = 2
         Configuration = "(H (1 [75] 4))"
      End
      Begin PaneConfiguration = 10
         NumPanes = 2
         Configuration = "(H (1[66] 2) )"
      End
      Begin PaneConfiguration = 11
         NumPanes = 2
         Configuration = "(H (4 [60] 2))"
      End
      Begin PaneConfiguration = 12
         NumPanes = 1
         Configuration = "(H (1) )"
      End
      Begin PaneConfiguration = 13
         NumPanes = 1
         Configuration = "(V (4))"
      End
      Begin PaneConfiguration = 14
         NumPanes = 1
         Configuration = "(V (2))"
      End
      ActivePaneConfig = 0
   End
   Begin DiagramPane = 
      Begin Origin = 
         Top = 0
         Left = 0
      End
      Begin Tables = 
         Begin Table = "STOCKMASTER"
            Begin Extent = 
               Top = 6
               Left = 38
               Bottom = 125
               Right = 230
            End
            DisplayFlags = 280
            TopColumn = 0
         End
      End
   End
   Begin SQLPane = 
   End
   Begin DataPane = 
      Begin ParameterDefaults = ""
      End
      Begin ColumnWidths = 9
         Width = 284
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
      End
   End
   Begin CriteriaPane = 
      Begin ColumnWidths = 11
         Column = 1440
         Alias = 900
         Table = 1170
         Output = 720
         Append = 1400
         NewValue = 1170
         SortType = 1350
         SortOrder = 1410
         GroupBy = 1350
         Filter = 1350
         Or = 1350
         Or = 1350
         Or = 1350
      End
   End
End
' , @level0type=N'SCHEMA',@level0name=N'dbo', @level1type=N'VIEW',@level1name=N'VWstk'
GO
EXEC sys.sp_addextendedproperty @name=N'MS_DiagramPaneCount', @value=1 , @level0type=N'SCHEMA',@level0name=N'dbo', @level1type=N'VIEW',@level1name=N'VWstk'
GO
EXEC sys.sp_addextendedproperty @name=N'MS_DiagramPane1', @value=N'[0E232FF0-B466-11cf-A24F-00AA00A3EFFF, 1.00]
Begin DesignProperties = 
   Begin PaneConfigurations = 
      Begin PaneConfiguration = 0
         NumPanes = 4
         Configuration = "(H (1[41] 4[21] 2[20] 3) )"
      End
      Begin PaneConfiguration = 1
         NumPanes = 3
         Configuration = "(H (1 [50] 4 [25] 3))"
      End
      Begin PaneConfiguration = 2
         NumPanes = 3
         Configuration = "(H (1 [50] 2 [25] 3))"
      End
      Begin PaneConfiguration = 3
         NumPanes = 3
         Configuration = "(H (4 [30] 2 [40] 3))"
      End
      Begin PaneConfiguration = 4
         NumPanes = 2
         Configuration = "(H (1 [56] 3))"
      End
      Begin PaneConfiguration = 5
         NumPanes = 2
         Configuration = "(H (2 [66] 3))"
      End
      Begin PaneConfiguration = 6
         NumPanes = 2
         Configuration = "(H (4 [50] 3))"
      End
      Begin PaneConfiguration = 7
         NumPanes = 1
         Configuration = "(V (3))"
      End
      Begin PaneConfiguration = 8
         NumPanes = 3
         Configuration = "(H (1[56] 4[18] 2) )"
      End
      Begin PaneConfiguration = 9
         NumPanes = 2
         Configuration = "(H (1 [75] 4))"
      End
      Begin PaneConfiguration = 10
         NumPanes = 2
         Configuration = "(H (1[66] 2) )"
      End
      Begin PaneConfiguration = 11
         NumPanes = 2
         Configuration = "(H (4 [60] 2))"
      End
      Begin PaneConfiguration = 12
         NumPanes = 1
         Configuration = "(H (1) )"
      End
      Begin PaneConfiguration = 13
         NumPanes = 1
         Configuration = "(V (4))"
      End
      Begin PaneConfiguration = 14
         NumPanes = 1
         Configuration = "(V (2))"
      End
      ActivePaneConfig = 0
   End
   Begin DiagramPane = 
      Begin Origin = 
         Top = 0
         Left = 0
      End
      Begin Tables = 
         Begin Table = "systypes"
            Begin Extent = 
               Top = 6
               Left = 38
               Bottom = 125
               Right = 198
            End
            DisplayFlags = 280
            TopColumn = 0
         End
         Begin Table = "syscolumns"
            Begin Extent = 
               Top = 6
               Left = 236
               Bottom = 125
               Right = 396
            End
            DisplayFlags = 280
            TopColumn = 6
         End
         Begin Table = "sysobjects"
            Begin Extent = 
               Top = 126
               Left = 38
               Bottom = 245
               Right = 215
            End
            DisplayFlags = 280
            TopColumn = 4
         End
         Begin Table = "syscomments"
            Begin Extent = 
               Top = 126
               Left = 253
               Bottom = 245
               Right = 413
            End
            DisplayFlags = 280
            TopColumn = 0
         End
      End
   End
   Begin SQLPane = 
   End
   Begin DataPane = 
      Begin ParameterDefaults = ""
      End
      Begin ColumnWidths = 9
         Width = 284
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
         Width = 1500
      End
   End
   Begin CriteriaPane = 
      Begin ColumnWidths = 11
         Column = 1440
         Alias = 1665
         Table = 1170
         Output = 720
         Append = 1400
         NewValue = 1170
         SortType = 1350
         SortOrder = 1410
         GroupBy = 1350
         Filter = 1350
         Or = 1350
         Or = 1350
         Or = 1350
 ' , @level0type=N'SCHEMA',@level0name=N'dbo', @level1type=N'VIEW',@level1name=N'vwTableList'
GO
EXEC sys.sp_addextendedproperty @name=N'MS_DiagramPane2', @value=N'     End
   End
End
' , @level0type=N'SCHEMA',@level0name=N'dbo', @level1type=N'VIEW',@level1name=N'vwTableList'
GO
EXEC sys.sp_addextendedproperty @name=N'MS_DiagramPaneCount', @value=2 , @level0type=N'SCHEMA',@level0name=N'dbo', @level1type=N'VIEW',@level1name=N'vwTableList'
GO
USE [master]
GO
ALTER DATABASE [sofast] SET  READ_WRITE 
GO
"""

# Note: I'll actually just copy the relevant parts from the prompt context mentally or use a tool if I can.
# Since I can't "read" the prompt again with a tool, I'll rely on my memory of the previous `view_file` or the prompt text.
# Actually, the prompt text IS the SQL script.

def extract_tables(text):
    tables = {}
    # Find CREATE TABLE [dbo].[tablename]( ... )
    table_matches = re.finditer(r'CREATE TABLE \[dbo\]\.\[(\w+)\]\s*\((.*?)\)\s*ON', text, re.DOTALL)
    for match in table_matches:
        table_name = match.group(1)
        columns_text = match.group(2)
        columns = []
        # Find [colname] [type]
        col_matches = re.finditer(r'\[(\w+)\]\s+\[(\w+)\]', columns_text)
        for col_match in col_matches:
            columns.append({
                "name": col_match.group(1),
                "type": col_match.group(2)
            })
        tables[table_name] = columns
    return tables

import json
results = extract_tables(sql_script)
print(json.dumps(results, indent=2))
